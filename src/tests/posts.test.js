const api = require("../client/apiClient");
const { validPostPayload } = require("../fixtures/post.fixture");

describe("Posts API", () => {
    test("Deve retornar um post válido ao consultar /posts/1", async () => {
        // Arrange
        const id = 1;

        // Act
        const response = await api.get(`/posts/${id}`);

        // Assert
        expect(response.status).toBe(200);
        expect(response.data).toHaveProperty("id", 1);
        expect(response.data).toHaveProperty("title");
        expect(typeof response.data.title).toBe("string");
        expect(response.data.title.length).toBeGreaterThan(0);
    });

    test("Deve retornar 404 ao consultar um post inexistente", async () => {
        // Arrange
        const id = 9999;

        // Act
        let response;

        try {
            await api.get(`/posts/${id}`);
        } catch (error) {
            response = error.response;
        }

        // Assert
        expect(response.status).toBe(404);
        expect(response.data).toEqual({});
    });

    test("Deve criar um novo post com sucesso", async () => {
        // Arrange
        const payload = validPostPayload();

        // Act
        const response = await api.post("/posts", payload);

        // Assert
        expect(response.status).toBe(201);
        expect(response.data).toHaveProperty("id");
        expect(typeof response.data.id).toBe("number");
        expect(response.data.title).toBe(payload.title);
        expect(response.data.body).toBe(payload.body);
        expect(response.data.userId).toBe(payload.userId);
    });

    test("Deve atualizar parcialmente o título do post", async () => {
        // Arrange
        const payload = {
            title: "novo título"
        };

        // Act
        const response = await api.patch("/posts/1", payload);

        // Assert
        expect(response.status).toBe(200);
        expect(response.data.title).toBe(payload.title);
    });
});