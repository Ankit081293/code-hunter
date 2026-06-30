import { NextResponse } from "next/server";
import { promises as fs } from 'fs';

// To handle a GET request to /api
export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get('id')
  const fileContents = await fs.readFile("blogDataJson/blogs.json", 'utf8');
  // Do whatever you want
  return NextResponse.json(JSON.parse(fileContents), { status: 200 });
}