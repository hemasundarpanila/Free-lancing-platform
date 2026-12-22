import express from 'express';
import bodyParser from 'body-parser';
import mongoose from 'mongoose';
import cors from 'cors';
import bcrypt from 'bcrypt';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import { Application, Chat, Freelancer, Project, User } from './model/Schema.js';
import { Server } from 'socket.io';
import http from 'http';
import SocketHandler from './SocketHandler.js';

// Auth Middleware
const verifyToken = (req, res, next) => {
    try {
        let token = req.header("Authorization");
        if (!token) return res.status(403).send("Access Denied");
        if (token.startsWith("Bearer ")) token = token.split(" ")[1];

        const verified = jwt.verify(token, process.env.JWT_SECRET);
        req.user = verified;
        next();
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Load environment variables
dotenv.config();

const app = express();

// Security middleware
app.use(helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" }
}));

// Logging middleware
app.use(morgan('dev'));

// Body parsing middleware
app.use(express.json({ limit: "30mb" }));
app.use(express.urlencoded({ limit: "30mb", extended: true }));

// CORS configuration
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));


const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: process.env.CLIENT_URL || 'http://localhost:3000',
        methods: ['GET', 'POST', 'PUT', 'DELETE']
    }
});

io.on("connection", (socket) => {
    console.log("User connected");

    SocketHandler(socket);
})


const PORT = process.env.PORT || 6001;

mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => {
    console.log('MongoDB connected successfully');


    app.post('/register', async (req, res) => {
        try {

            const { username, email, password, usertype } = req.body;

            // Input validation
            if (!username || !email || !password || !usertype) {
                return res.status(400).json({ error: 'All fields are required' });
            }

            if (password.length < 6) {
                return res.status(400).json({ error: 'Password must be at least 6 characters' });
            }

            // Check if user already exists
            const existingUser = await User.findOne({ email });
            if (existingUser) {
                return res.status(400).json({ error: 'User with this email already exists' });
            }

            const salt = await bcrypt.genSalt();
            const passwordHash = await bcrypt.hash(password, salt);

            const newUser = new User({
                username,
                email,
                password: passwordHash,
                usertype
            });

            const user = await newUser.save();

            if (usertype === 'freelancer') {
                const newFreelancer = new Freelancer({
                    userId: user._id
                })
                await newFreelancer.save();
            }

            const token = jwt.sign(
                { id: user._id, email: user.email, usertype: user.usertype },
                process.env.JWT_SECRET,
                { expiresIn: '7d' }
            );

            res.status(200).json({ user, token });

        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });


    app.post('/login', async (req, res) => {
        try {
            const { email, password } = req.body;
            const user = await User.findOne({ email: email });
            if (!user) return res.status(400).json({ msg: "User does not exist" });

            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

            // Generate JWT token
            const token = jwt.sign(
                { id: user._id, email: user.email, usertype: user.usertype },
                process.env.JWT_SECRET,
                { expiresIn: '7d' }
            );

            res.status(200).json({ user, token });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });


    app.get('/fetch-freelancer/:id', async (req, res) => {
        try {

            const freelancer = await Freelancer.findOne({ userId: req.params.id });

            res.status(200).json(freelancer);

        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    })

    app.post('/update-freelancer', verifyToken, async (req, res) => {
        const { freelancerId, updateSkills, description } = req.body;
        try {

            const freelancer = await Freelancer.findById(freelancerId);

            let skills = updateSkills.split(',');

            freelancer.skills = skills;
            freelancer.description = description;

            await freelancer.save();

            res.status(200).json(freelancer);

        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    })


    // fetch project

    app.get('/fetch-project/:id', async (req, res) => {
        try {

            const project = await Project.findById(req.params.id);

            res.status(200).json(project);

        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    })

    // fetch all projects
    app.get('/fetch-projects', async (req, res) => {
        try {

            const projects = await Project.find();

            res.status(200).json(projects);

        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    })

    app.post('/new-project', verifyToken, async (req, res) => {
        const { title, description, budget, skills, clientId, clientName, clientEmail } = req.body;
        try {

            const projectSkills = skills.split(',');
            const newProject = new Project({
                title,
                description,
                budget,
                skills: projectSkills,
                clientId,
                clientName,
                clientEmail,
                postedDate: new Date()
            })
            await newProject.save();
            res.status(200).json({ message: "Project added" });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    })


    // make bid

    app.post('/make-bid', verifyToken, async (req, res) => {
        const { clientId, freelancerId, projectId, proposal, bidAmount, estimatedTime } = req.body;
        try {

            const freelancer = await User.findById(freelancerId);
            const freelancerData = await Freelancer.findOne({ userId: freelancerId });
            const project = await Project.findById(projectId);
            const client = await User.findById(clientId);

            const newApplication = new Application({
                projectId,
                clientId,
                clientName: client.username,
                clientEmail: client.email,
                freelancerId,
                freelancerName: freelancer.username,
                freelancerEmail: freelancer.email,
                freelancerSkills: freelancerData.skills,
                title: project.title,
                description: project.description,
                budget: project.budget,
                requiredSkills: project.skills,
                proposal,
                bidAmount,
                estimatedTime
            })

            const application = await newApplication.save();

            project.bids.push(freelancerId);
            project.bidAmounts.push(parseInt(bidAmount));

            console.log(application);

            if (application) {

                freelancerData.applications.push(application._id)
            }

            await freelancerData.save();
            await project.save();


            res.status(200).json({ message: "bidding successful" });
        } catch (err) {
            console.log(err)
            res.status(500).json({ error: err.message });
        }
    })


    // fetch all applications
    app.get('/fetch-applications', async (req, res) => {
        try {

            const applications = await Application.find();

            res.status(200).json(applications);

        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    })


    // approve application
    app.get('/approve-application/:id', verifyToken, async (req, res) => {
        try {

            const application = await Application.findById(req.params.id);

            const project = await Project.findById(application.projectId);

            const freelancer = await Freelancer.findOne({ userId: application.freelancerId });

            const user = await User.findById(application.freelancerId);

            application.status = 'Accepted';

            await application.save();

            const remainingApplications = await Application.find({ projectId: application.projectId, status: "Pending" });

            remainingApplications.map(async (appli) => {
                appli.status = 'Rejected';
                await appli.save();
            })

            project.freelancerId = freelancer.userId;
            project.freelancerName = user.email;
            project.budget = application.bidAmount;

            project.status = "Assigned";

            freelancer.currentProjects.push(project._id);

            await project.save();
            await freelancer.save();


            res.status(200).json({ message: "Application approved!!" });

        } catch (err) {
            console.log(err);
            res.status(500).json({ error: err.message });
        }
    })

    // reject application
    app.get('/reject-application/:id', verifyToken, async (req, res) => {
        try {

            const application = await Application.findById(req.params.id);



            application.status = 'Rejected';

            await application.save();



            res.status(200).json({ message: "Application rejected!!" });

        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    })


    // submit project
    app.post('/submit-project', verifyToken, async (req, res) => {
        const { clientId, freelancerId, projectId, projectLink, manualLink, submissionDescription } = req.body;
        try {

            const project = await Project.findById(projectId);

            project.projectLink = projectLink;
            project.manualLink = manualLink;
            project.submissionDescription = submissionDescription;
            project.submission = true;

            await project.save();
            res.status(200).json({ message: "Project submitted successfully" });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });


    // approve submission
    app.get('/approve-submission/:id', verifyToken, async (req, res) => {
        try {

            const project = await Project.findById(req.params.id);
            const freelancer = await Freelancer.findOne({ userId: project.freelancerId });

            project.submissionAccepted = true;
            project.status = "Completed";

            freelancer.currentProjects = freelancer.currentProjects.filter(id => id.toString() !== project._id.toString());
            freelancer.completedProjects.push(project._id);

            freelancer.funds = parseInt(freelancer.funds) + parseInt(project.budget);

            await project.save();
            await freelancer.save();

            res.status(200).json({ message: "submission approved" });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });


    // reject submission
    app.get('/reject-submission/:id', verifyToken, async (req, res) => {
        try {

            const project = await Project.findById(req.params.id);

            project.submission = false;
            project.projectLink = "";
            project.manualLink = "";
            project.submissionDescription = "";

            await project.save();

            res.status(200).json({ message: "Submission rejected" });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });


    // fetch all users
    app.get('/fetch-users', async (req, res) => {
        try {

            const users = await User.find();

            res.status(200).json(users);

        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    })



    // fetch chats
    app.get('/fetch-chats/:id', async (req, res) => {
        try {

            const chats = await Chat.findById(req.params.id);

            console.log(chats);

            res.status(200).json(chats);

        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    })


    // DEV ONLY: Clear all database collections
    app.delete('/clear-database', async (req, res) => {
        try {
            await User.deleteMany({});
            await Freelancer.deleteMany({});
            await Project.deleteMany({});
            await Application.deleteMany({});
            await Chat.deleteMany({});

            console.log('Database cleared!');
            res.status(200).json({ message: "All collections cleared successfully!" });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    })


    server.listen(PORT, () => {
        console.log(`Running @ ${PORT}`);
    });
}).catch((e) => console.log(`Error in db connection ${e}`));