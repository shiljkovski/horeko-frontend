import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";

async function getData() {
  const url = "http://localhost:3000/";
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    console.log(result);
  } catch (error:any) {
    console.error(error.message);
  }
}

getData();

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return <Welcome />;
}
