import swaggerAutogen from "swagger-autogen";

const doc = {
    info: {
        version: "v0.0.1",
        title: "Dokumentasi API COURSE",
        description: "Dokumentasi API COURSE",
    },
    servers: [
        {
            url: "http://localhost:3000/api",
            description: "Local Server",
        },
        {
            url: "https://be-online-course-web.vercel.app/api",
            description: "Deploy Server",
        },
    ],
    components: {
        securitySchemes: {
            bearerAuth: {
                type: "http",
                scheme: "bearer",
            },
        },
        schemas: {
            LoginRequest: {
                identifier: "andiakbar",
                password: "12341234",
            },
            RegisterRequest: {
                fullName: "Fahri Afrizal",
                username: "fahri17",
                email: "fahri17@yopmail.com",
                password: "1234512345",
                confirmPassword: "1234512345",
            },
            ActivationRequest: {
                code: "abcdef",
            },
        },
    },
};

const outputFile = "./swagger_output.json";
const endpointsFiles = ["../routes/api.ts"];

swaggerAutogen({ openapi: "3.0.0" })(outputFile, endpointsFiles, doc);
