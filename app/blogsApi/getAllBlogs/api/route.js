import { NextResponse } from "next/server";
import { promises as fs } from 'fs';

// To handle a GET request to /api
export async function GET(request) {
const { searchParams } = new URL(request.url);
const id = searchParams.get('id');
  var fileContents = await fs.readFile("blogDataJson/blogs.json", 'utf8');
  fileContents = JSON.parse(fileContents);
  if(id !== null && id !== ""){
    fileContents = fileContents.filter(function(item){
        return item.id == id;
    });
  }
  // Do whatever you want
  return NextResponse.json(fileContents, { status: 200 });
}