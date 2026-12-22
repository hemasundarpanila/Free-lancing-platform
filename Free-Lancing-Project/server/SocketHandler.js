import { Chat, Project } from "./model/Schema.js";
import { v4 as uuid } from 'uuid';

const SocketHandler = (socket) => {

  socket.on("join-chat-room", async ({ projectId, freelancerId }) => {
    const project = await Project.findById(projectId);

    if (project.freelancerId === freelancerId) {

      await socket.join(projectId);

      console.log(socket.rooms);


      socket.broadcast.to(projectId).emit("user-joined-room");

      // Use atomic upsert to prevent duplicate key errors
      const chats = await Chat.findOneAndUpdate(
        { _id: projectId },
        { $setOnInsert: { _id: projectId, messages: [] } },
        { upsert: true, new: true }
      );

      await socket.emit('messages-updated', { chats });
    }
  })


  socket.on("join-chat-room-client", async ({ projectId }) => {
    const project = await Project.findById(projectId);

    if (project.status === "Assigned" || project.status === "Completed") {

      await socket.join(projectId);

      console.log(socket.rooms);


      socket.broadcast.to(projectId).emit("user-joined-room");

      // Use atomic upsert to prevent duplicate key errors
      const chats = await Chat.findOneAndUpdate(
        { _id: projectId },
        { $setOnInsert: { _id: projectId, messages: [] } },
        { upsert: true, new: true }
      );

      await socket.emit('messages-updated', { chats });
    }
  })

  socket.on('update-messages', async ({ projectId }) => {
    try {
      const chat = await Chat.findOne({ projectId });
      console.log('updating messages');
      socket.emit('messages-updated', { chat });
    } catch (error) {
      console.error('Error updating messages:', error);
    }
  });


  socket.on('new-message', async ({ projectId, senderId, message, time }) => {
    try {
      await Chat.findOneAndUpdate(
        { _id: projectId },
        { $addToSet: { messages: { id: uuid(), text: message, senderId, time } } },
        { new: true }
      );

      const chat = await Chat.findOne({ _id: projectId });
      console.log(chat);
      socket.emit('messages-updated', { chat });
      socket.broadcast.to(projectId).emit('message-from-user');
    } catch (error) {
      console.error('Error adding new message:', error);
    }
  });



}

export default SocketHandler;