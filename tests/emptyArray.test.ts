let baseURLWithEndpoint: string = 'http://localhost:3000/users';
import {StatusCodes} from "http-status-codes";
import {expect, test} from '@playwright/test'

test('all users: should return empty array when no users', async ({ request }) => {
    const response = await request.get(`${baseURLWithEndpoint}`);
    expect(response.status()).toBe(StatusCodes.OK);
    const responseBody = await response.text()
    expect(responseBody).toBe('[]');
});