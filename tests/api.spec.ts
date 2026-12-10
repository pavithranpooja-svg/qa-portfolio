import {test, expect} from '@playwright/test'

const baseURL = 'https://restful-booker.herokuapp.com';

test('create a booking and read it back', async ({ request }) => {
  const newBooking = {
    firstname: 'Dana',
    lastname: 'Tester',
    totalprice: 150,
    depositpaid: true,
    bookingdates: { checkin: '2027-02-01', checkout: '2027-02-05' },
    additionalneeds: 'Breakfast',
  };

  const createResponse = await request.post(`${baseURL}/booking`, {
    data: newBooking,
    // headers: { Accept: 'application/json' },
  });
  await expect(createResponse).toBeOK();
  const created = await createResponse.json();
  expect(created.booking.firstname).toBe('Dana');

  const getResponse = await request.get(`${baseURL}/booking/${created.bookingid}`, {
    // headers: { Accept: 'application/json' },
  });
  expect(getResponse.status()).toBe(200);
  const fetched = await getResponse.json();
  expect(fetched.lastname).toBe('Tester');
  expect(fetched.totalprice).toBe(150);
});

test('Get list of booking Ids', async ({request}) => {
  const response = await request.get(`${baseURL}/booking`);
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(Array.isArray(body)).toBe(true);
  expect(body.length).toBeGreaterThan(0);
});
