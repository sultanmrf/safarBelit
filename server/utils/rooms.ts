import fs from "fs/promises";
import path from "path";
import type { Room } from "~~/types/room";

const ROOMS_FILE_PATH = path.join(process.cwd(), "data", "rooms.data.json");

export async function readRooms(): Promise<Room[]> {
  try {
    const data = await fs.readFile(ROOMS_FILE_PATH, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

export async function writeRooms(rooms: Room[]): Promise<void> {
  await fs.mkdir(path.dirname(ROOMS_FILE_PATH), { recursive: true });
  await fs.writeFile(ROOMS_FILE_PATH, JSON.stringify(rooms, null, 2), "utf-8");
}

export async function getRoomById(id: number): Promise<Room | null> {
  const rooms = await readRooms();
  return rooms.find((room) => room.id === id) || null;
}

export async function getRoomsByHotelId(hotelId: number): Promise<Room[]> {
  const rooms = await readRooms();
  return rooms.filter((room) => room.hotelId === hotelId);
}

export async function createRoom(roomData: Omit<Room, "id">): Promise<Room> {
  const rooms = await readRooms();
  const newRoom: Room = {
    ...roomData,
    id: rooms.length > 0 ? Math.max(...rooms.map((r) => r.id)) + 1 : 1,
  };
  rooms.push(newRoom);
  await writeRooms(rooms);
  return newRoom;
}

export async function updateRoom(
  id: number,
  roomData: Partial<Room>,
): Promise<Room | null> {
  const rooms = await readRooms();
  const index = rooms.findIndex((room) => room.id === id);

  if (index === -1) return null;

  rooms[index] = { ...rooms[index], ...roomData, id };
  await writeRooms(rooms);
  return rooms[index];
}

export async function deleteRoom(id: number): Promise<boolean> {
  const rooms = await readRooms();
  const filtered = rooms.filter((room) => room.id !== id);

  if (filtered.length === rooms.length) return false;

  await writeRooms(filtered);
  return true;
}
