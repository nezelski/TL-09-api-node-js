// tests/api.spec.ts
import { test, expect } from '@playwright/test';
import {UserDTO} from "./DTO/UserDTO";
import {StatusCodes} from "http-status-codes";

let baseURLWithEndpoint: string = 'http://localhost:3000/users';

test.describe('User management API', () => {


    test('find user: should return a user by ID', async ({ request }) => {
        const createUserResponse = await request.post(`${baseURLWithEndpoint}`);
        const createUserJson:UserDTO = await createUserResponse.json();
        const findUserResponse = await request.get(`${baseURLWithEndpoint}/${createUserJson.id}`);
        expect(findUserResponse.status()).toBe(StatusCodes.OK);
        const findUserJson:UserDTO = await findUserResponse.json();
        UserDTO.checkUserResponse(findUserJson);

    });

    test('find user: should return 404 if user not found', async ({ request }) => {
        const findUserResponse = await request.get(`${baseURLWithEndpoint}/206`);
        expect(findUserResponse.status()).toBe(StatusCodes.NOT_FOUND);
    });

    test('create user: should add a new user', async ({ request }) => {
        const createUserResponse = await request.post(`${baseURLWithEndpoint}`);
        expect(createUserResponse.status()).toBe(StatusCodes.CREATED);
        const createUserJson:UserDTO = await createUserResponse.json();
        UserDTO.checkUserResponse(createUserJson);
    });

    test('delete user: should delete a user by ID', async ({ request }) => {
        const createUserResponse = await request.post(`${baseURLWithEndpoint}`);
        const createUserJson:UserDTO = await createUserResponse.json();
        const deleteUserResponse = await request.delete(`${baseURLWithEndpoint}/${createUserJson.id}`);
        expect(deleteUserResponse.status()).toBe(StatusCodes.OK);
        const deleteUserJson:UserDTO = await deleteUserResponse.json();
        UserDTO.checkUserResponse(deleteUserJson);
    });

    test('delete user: should return 404 if user not found', async ({ request }) => {
        const deleteUserResponse = await request.delete(`${baseURLWithEndpoint}/200`);
        expect(deleteUserResponse.status()).toBe(StatusCodes.NOT_FOUND);
    });
});
