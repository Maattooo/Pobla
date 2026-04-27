import axios from "axios";
import type { AxiosResponse } from "axios";

const BASE_URL = "http://localhost:3000";

function authHeaders() {
  const token = localStorage.getItem("token");
  return { Authorization: `Bearer ${token}` };
}

// User types & functions

export interface User {
  _id: string;
  name: string;
  username: string;
  password?: string;
}

export interface CreateUserPayload {
  name: string;
  username: string;
  password: string;
}

export interface UpdateUserPayload {
  name?: string;
  username?: string;
  password?: string;
}

export async function getUsers(): Promise<User[] | null> {
  const response: AxiosResponse<User[]> = await axios.get(`${BASE_URL}/users`);
  return response.status === 200 ? response.data : null;
}

export async function getUser(id: string): Promise<User | null> {
  const response: AxiosResponse<User> = await axios.get(`${BASE_URL}/users/${id}`);
  return response.status === 200 ? response.data : null;
}

export async function createUser(user: CreateUserPayload): Promise<AxiosResponse> {
  return axios.post(`${BASE_URL}/users`, user);
}

export async function updateUser(id: string, user: UpdateUserPayload): Promise<AxiosResponse> {
  return axios.put(`${BASE_URL}/users/${id}`, user);
}

export async function deleteUser(id: string): Promise<AxiosResponse> {
  return axios.delete(`${BASE_URL}/users/${id}`);
}

export interface Event {
  _id: string;
  name: string;
  when: string;
  time: string;
  location: string;
  createdAt?: string;
}

export interface CreateEventPayload {
  name: string;
  when: string;
  time: string;
  location: string;
}

export interface UpdateEventPayload {
  name?: string;
  when?: string;
  time?: string;
  location?: string;
}

export async function getEvents(): Promise<Event[] | null> {
  const response: AxiosResponse<Event[]> = await axios.get(
    `${BASE_URL}/api/events`,
    { headers: authHeaders() }
  );
  return response.status === 200 ? response.data : null;
}

export async function createEvent(event: CreateEventPayload): Promise<AxiosResponse> {
  return axios.post(`${BASE_URL}/api/events`, event, { headers: authHeaders() });
}

export async function updateEvent(id: string, event: UpdateEventPayload): Promise<AxiosResponse> {
  return axios.put(`${BASE_URL}/api/events/${id}`, event, { headers: authHeaders() });
}

export async function deleteEvent(id: string): Promise<AxiosResponse> {
  return axios.delete(`${BASE_URL}/api/events/${id}`, { headers: authHeaders() });
}


export interface Post {
  _id: string;
  eventId: string;
  eventName: string;
  eventDate: string;
  details: string;
  image: string;
  location: string;
  time: string;
  archived: boolean;
  createdAt?: string;
}

export interface CreatePostPayload {
  eventId: string;
  eventName: string;
  eventDate: string;
  details: string;
  image?: string;
}

export interface UpdatePostPayload {
  eventId?: string;
  eventName?: string;
  eventDate?: string;
  details?: string;
  image?: string;
  archived?: boolean;
  location?: string;
  time?: string;
}

// Public — no auth needed, used by home page
export async function getPublicPosts(): Promise<Post[] | null> {
  const response: AxiosResponse<Post[]> = await axios.get(`${BASE_URL}/api/posts/public`);
  return response.status === 200 ? response.data : null;
}

// Admin — requires token
export async function getPosts(): Promise<Post[] | null> {
  const response: AxiosResponse<Post[]> = await axios.get(
    `${BASE_URL}/api/posts`,
    { headers: authHeaders() }
  );
  return response.status === 200 ? response.data : null;
}

export async function createPost(post: CreatePostPayload): Promise<AxiosResponse> {
  return axios.post(`${BASE_URL}/api/posts`, post, { headers: authHeaders() });
}

export async function updatePost(id: string, post: UpdatePostPayload): Promise<AxiosResponse> {
  return axios.put(`${BASE_URL}/api/posts/${id}`, post, { headers: authHeaders() });
}

export async function deletePost(id: string): Promise<AxiosResponse> {
  return axios.delete(`${BASE_URL}/api/posts/${id}`, { headers: authHeaders() });
}

export async function archivePost(id: string): Promise<AxiosResponse> {
  return axios.put(`${BASE_URL}/api/posts/${id}`, { archived: true }, { headers: authHeaders() });
}