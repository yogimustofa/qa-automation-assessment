import { test, expect } from '@playwright/test';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

test.describe('JSONPlaceholder API Testing', () => {

    // ===================================
    // POSITIVE TEST CASES
    // ===================================

    test.describe('Positive Cases', () => {

        test('GET /posts - Get all posts (200 OK)', async ({ request }) => {
            const response = await request.get(`${BASE_URL}/posts`);

            expect(response.status()).toBe(200);

            const posts = await response.json();
            expect(posts.length).toBeGreaterThan(0);
            expect(posts[0]).toHaveProperty('userId');
            expect(posts[0]).toHaveProperty('id');
            expect(posts[0]).toHaveProperty('title');
            expect(posts[0]).toHaveProperty('body');

            console.log('✅ GET /posts - PASSED');
            console.log(`Total posts: ${posts.length}`);
        });

        test('GET /posts/1 - Get single post (200 OK)', async ({ request }) => {
            const response = await request.get(`${BASE_URL}/posts/1`);

            expect(response.status()).toBe(200);

            const post = await response.json();
            expect(post.id).toBe(1);
            expect(post).toHaveProperty('userId');
            expect(post).toHaveProperty('title');
            expect(post).toHaveProperty('body');
            expect(post.title).toBeTruthy();

            console.log('✅ GET /posts/1 - PASSED');
            console.log(`Post title: ${post.title}`);
        });

        test('GET /posts/1/comments - Get comments for post (200 OK)', async ({ request }) => {
            const response = await request.get(`${BASE_URL}/posts/1/comments`);

            expect(response.status()).toBe(200);

            const comments = await response.json();
            expect(comments.length).toBeGreaterThan(0);
            expect(comments[0]).toHaveProperty('postId');
            expect(comments[0]).toHaveProperty('id');
            expect(comments[0]).toHaveProperty('name');
            expect(comments[0]).toHaveProperty('email');
            expect(comments[0]).toHaveProperty('body');
            expect(comments[0].postId).toBe(1);

            console.log('✅ GET /posts/1/comments - PASSED');
            console.log(`Total comments: ${comments.length}`);
        });

        test('POST /posts - Create new post (201 Created)', async ({ request }) => {
            const newPost = {
                title: 'Test Post by Muhammad Yogi Mustofa',
                body: 'This is a test post for QA automation assessment',
                userId: 1
            };

            const response = await request.post(`${BASE_URL}/posts`, {
                data: newPost
            });

            expect(response.status()).toBe(201);

            const createdPost = await response.json();
            expect(createdPost).toHaveProperty('id');
            expect(createdPost.title).toBe(newPost.title);
            expect(createdPost.body).toBe(newPost.body);
            expect(createdPost.userId).toBe(newPost.userId);

            console.log('✅ POST /posts - PASSED');
            console.log(`Created post ID: ${createdPost.id}`);
        });

        test('PUT /posts/1 - Update existing post (200 OK)', async ({ request }) => {
            const updatedPost = {
                id: 1,
                title: 'Updated Title by Yogi',
                body: 'Updated body content',
                userId: 1
            };

            const response = await request.put(`${BASE_URL}/posts/1`, {
                data: updatedPost
            });

            expect(response.status()).toBe(200);

            const post = await response.json();
            expect(post.id).toBe(1);
            expect(post.title).toBe(updatedPost.title);
            expect(post.body).toBe(updatedPost.body);

            console.log('✅ PUT /posts/1 - PASSED');
            console.log(`Updated title: ${post.title}`);
        });

        test('PATCH /posts/1 - Partial update post (200 OK)', async ({ request }) => {
            const partialUpdate = {
                title: 'Partially Updated Title'
            };

            const response = await request.patch(`${BASE_URL}/posts/1`, {
                data: partialUpdate
            });

            expect(response.status()).toBe(200);

            const post = await response.json();
            expect(post.title).toBe(partialUpdate.title);
            expect(post).toHaveProperty('body');
            expect(post).toHaveProperty('userId');

            console.log('✅ PATCH /posts/1 - PASSED');
        });

        test('DELETE /posts/1 - Delete post (200 OK)', async ({ request }) => {
            const response = await request.delete(`${BASE_URL}/posts/1`);

            expect(response.status()).toBe(200);

            console.log('✅ DELETE /posts/1 - PASSED');
        });

        test('GET /users - Get all users (200 OK)', async ({ request }) => {
            const response = await request.get(`${BASE_URL}/users`);

            expect(response.status()).toBe(200);

            const users = await response.json();
            expect(users.length).toBe(10);
            expect(users[0]).toHaveProperty('id');
            expect(users[0]).toHaveProperty('name');
            expect(users[0]).toHaveProperty('email');
            expect(users[0]).toHaveProperty('address');

            console.log('✅ GET /users - PASSED');
            console.log(`Total users: ${users.length}`);
        });

    });

    // ===================================
    // NEGATIVE TEST CASES
    // ===================================

    test.describe('Negative Cases', () => {

        test('GET /posts/999999 - Non-existent post (404 Not Found)', async ({ request }) => {
            const response = await request.get(`${BASE_URL}/posts/999999`);

            // JSONPlaceholder returns 404 for non-existent resources
            expect(response.status()).toBe(404);

            console.log('✅ GET /posts/999999 - Correctly returned 404');
        });

        test('GET /invalid-endpoint - Invalid route (404 Not Found)', async ({ request }) => {
            const response = await request.get(`${BASE_URL}/invalid-endpoint`);

            expect(response.status()).toBe(404);

            console.log('✅ GET /invalid-endpoint - Correctly returned 404');
        });

        test('POST /posts - Empty body (201 but validation)', async ({ request }) => {
            const invalidPost = {};

            const response = await request.post(`${BASE_URL}/posts`, {
                data: invalidPost
            });

            // JSONPlaceholder still returns 201 (it's a mock API)
            // In real API, this should return 400/422
            expect(response.status()).toBe(201);

            const post = await response.json();
            expect(post).toHaveProperty('id');

            console.log('✅ POST /posts (empty) - Handled (mock API limitation)');
            console.log('Note: Real API should return 400/422 for empty body');
        });

        test('POST /posts - Missing required fields', async ({ request }) => {
            const invalidPost = {
                title: 'Only title, missing body and userId'
            };

            const response = await request.post(`${BASE_URL}/posts`, {
                data: invalidPost
            });

            // JSONPlaceholder accepts this (mock limitation)
            expect(response.status()).toBe(201);

            console.log('✅ POST /posts (incomplete) - Handled');
            console.log('Note: Real API should validate required fields');
        });

        test('PUT /posts/999999 - Update non-existent post (500)', async ({ request }) => {
            const updateData = {
                id: 999999,
                title: 'Updated Title',
                body: 'Updated Body',
                userId: 1
            };

            const response = await request.put(`${BASE_URL}/posts/999999`, {
                data: updateData
            });

            // JSONPlaceholder returns 500 for non-existent resource update
            expect(response.status()).toBe(500);

            console.log('✅ PUT /posts/999999 - Correctly returned 500');
        });

        test('DELETE /posts/999999 - Delete non-existent post (200)', async ({ request }) => {
            const response = await request.delete(`${BASE_URL}/posts/999999`);

            // JSONPlaceholder returns 200 even for non-existent (mock limitation)
            expect(response.status()).toBe(200);

            console.log('✅ DELETE /posts/999999 - Handled');
            console.log('Note: Real API might return 404');
        });

        test('GET /posts with invalid query params', async ({ request }) => {
            const response = await request.get(`${BASE_URL}/posts?userId=abc`);

            // JSONPlaceholder returns 200 with empty array
            expect(response.status()).toBe(200);

            const posts = await response.json();
            expect(posts.length).toBe(0);

            console.log('✅ GET /posts?userId=abc - Handled gracefully');
        });

        test('POST /posts - Invalid JSON structure', async ({ request }) => {
            try {
                const response = await request.post(`${BASE_URL}/posts`, {
                    data: 'invalid-json-string',
                    headers: {
                        'Content-Type': 'application/json'
                    }
                });

                // Should handle gracefully
                expect([200, 201, 400, 422]).toContain(response.status());

                console.log('✅ POST /posts (invalid JSON) - Handled');
            } catch (error) {
                console.log('✅ POST /posts (invalid JSON) - Error caught as expected');
            }
        });

    });

    // ===================================
    // ADDITIONAL VALIDATION TESTS
    // ===================================

    test.describe('Data Validation & Response Time', () => {

        test('Response time validation - GET /posts', async ({ request }) => {
            const startTime = Date.now();
            const response = await request.get(`${BASE_URL}/posts`);
            const endTime = Date.now();

            const responseTime = endTime - startTime;

            expect(response.status()).toBe(200);
            expect(responseTime).toBeLessThan(3000); // Should respond within 3 seconds

            console.log(`✅ Response time: ${responseTime}ms (< 3000ms)`);
        });

        test('Content-Type validation', async ({ request }) => {
            const response = await request.get(`${BASE_URL}/posts/1`);

            expect(response.status()).toBe(200);
            expect(response.headers()['content-type']).toContain('application/json');

            console.log('✅ Content-Type validation - PASSED');
        });

        test('Data structure validation - POST response', async ({ request }) => {
            const newPost = {
                title: 'Validation Test',
                body: 'Testing response structure',
                userId: 1
            };

            const response = await request.post(`${BASE_URL}/posts`, {
                data: newPost
            });

            const post = await response.json();

            // Validate response structure
            expect(typeof post.id).toBe('number');
            expect(typeof post.title).toBe('string');
            expect(typeof post.body).toBe('string');
            expect(typeof post.userId).toBe('number');

            console.log('✅ Data structure validation - PASSED');
        });

    });

});
