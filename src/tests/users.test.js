const api = require("../client/apiClient");
const { isValidEmail } = require("../helpers/schemaHelper");

describe("Users API", () => {
    test("Deve retornar um usuário válido respeitando o schema esperado", async () => {
        // Arrange
        const id = 1;

        // Act
        const response = await api.get(`/users/${id}`);

        // Assert
        expect(response.status).toBe(200);
        expect(typeof response.data.id).toBe("number");
        expect(typeof response.data.name).toBe("string");
        expect(response.data.name.length).toBeGreaterThan(0);
        expect(typeof response.data.username).toBe("string");
        expect(response.data.username.length).toBeGreaterThan(0);
        expect(isValidEmail(response.data.email)).toBe(true);
    });
});