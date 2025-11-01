import {UserDTO} from "./DTO/UserDTO";

let baseURLWithEndpoint: string = 'http://localhost:3000/users';
import {StatusCodes} from "http-status-codes";
import type { APIRequestContext, APIResponse} from '@playwright/test'
import {expect, test} from '@playwright/test'


test.describe('User management API', ()=> {

    const prepareEnv =  async (request:APIRequestContext) => {
        const responseUsers= await request.get(`${baseURLWithEndpoint}`);
        const users:UserDTO[] = await responseUsers.json();
        for (let i=0; i<users.length; i++) {
            await request.delete(`${baseURLWithEndpoint}/${users[i].id}`);
        }

    }

    test('14.1. check of returning all users', async ({request}) => {
        await prepareEnv(request);
        await UserDTO.createUsers(5, request);
        const response = await request.get(`${baseURLWithEndpoint}`);
        expect(response.status()).toBe(StatusCodes.OK);
        const responseBody: UserDTO[] = await response.json();
        console.log(responseBody);
        expect(responseBody.length).toBe(5);
    });

    test ('14.2. check of deletion of all users', async ({request}) => {
        await prepareEnv(request);
        await UserDTO.createUsers(5, request);
        const responseUsers = await request.get(`${baseURLWithEndpoint}`);
        const responseBody: UserDTO[] = await responseUsers.json();

        for (let i=0; i< responseBody.length; i++) {
            await request.delete (`${baseURLWithEndpoint}/${responseBody[i].id}`);
        }

        const responseUsersAfterDeletion = await request.get(`${baseURLWithEndpoint}`);
        const responseUsersAfterDeletionJson = await responseUsersAfterDeletion.json();
        expect(responseUsersAfterDeletion.status()).toBe(StatusCodes.OK);
        expect (responseUsersAfterDeletionJson.length).toBe(0);
    })

    test ('14.3. check of deletion of 1 user by id', async ({request}) => {
        await prepareEnv(request);
        await UserDTO.createUsers(5, request);
        const responseUsers = await request.get(`${baseURLWithEndpoint}`);
        const responseBody: UserDTO[] = await responseUsers.json();
        const id = responseBody[0].id;
        await request.delete(`${baseURLWithEndpoint}/${id}`);
        const responseUsersAfterDeletion = await request.get(`${baseURLWithEndpoint}`);
        const responseUsersAfterDeletionJson:UserDTO[] = await responseUsersAfterDeletion.json();
        const checkUserDeleted = await request.get(`${baseURLWithEndpoint}/${id}`);
        expect(responseUsersAfterDeletionJson.length).toBe(responseBody.length-1);
        expect (checkUserDeleted.status()).toBe(StatusCodes.NOT_FOUND);
    })
})