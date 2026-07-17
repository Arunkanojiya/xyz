    import { gql } from "apollo-server-express";


    const typeDefs = gql`
        type Todo{
        id:ID!
        title:String!
        completed:Boolean!
        user:User
        }

        type User{
            id:ID!
            name:String!
            email:String!
        }

        type AuthPayload{
            token:String!
            user:User!
        }

        type Query{
            getTodos:[Todo!]!
        }

        type Mutation{

            register(name:String!,email:String!,password:String!):AuthPayload!
            login(email:String!,password:String!):AuthPayload!

            createTodo(title:String!,completed:Boolean):Todo!
            updateTodo(id:ID!,title:String,completed:Boolean):Todo!
            deleteTodo(id:ID!):String!

        }

    `

    export default typeDefs;
