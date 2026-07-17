import express from 'express';
import { ApolloServer } from 'apollo-server-express';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import typeDefs from './schema/typeDefs.js';
import resolvers from './schema/resolvers.js';
import { authMiddleware } from '../src/middleware/authMiddleware.js';


dotenv.config();


const startServer = async () => {
    const app = express();

    await connectDB();

    const server = new ApolloServer({
        typeDefs,
        resolvers,
        context:authMiddleware
    })

    await server.start();

    server.applyMiddleware({ app, path: '/graphql' });

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
        console.log(`Server is running at http://localhost:${PORT}${server.graphqlPath}`);
    })
}
startServer();