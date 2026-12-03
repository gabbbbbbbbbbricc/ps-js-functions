// B3. Mixed default + named exports
export const API_URL = "https://api.college.example/v1";
export const TIMEOUT = 5000;

export default function createConfig(env) {
  const urls = {
    dev: "http://localhost:3000/api",
    prod: API_URL,
  };
  return { env, apiUrl: urls[env] ?? urls.dev, timeout: TIMEOUT };
}
