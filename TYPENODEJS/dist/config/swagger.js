import swaggerJSDoc from "swagger-jsdoc";
// ✅ Define Swagger options correctly
const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Simple Blog API",
            version: "1.0.0",
            description: "API documentation for the Simple Blog project",
        },
        servers: [
            {
                url: "http://localhost:3000",
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                },
            },
        },
    },
    // ✅ this must be outside "definition"
    apis: ["./src/routes/*.ts"],
};
// ✅ Use swaggerJSDoc() to generate the specification
const swaggerSpec = swaggerJSDoc(options);
export default swaggerSpec;
//# sourceMappingURL=swagger.js.map