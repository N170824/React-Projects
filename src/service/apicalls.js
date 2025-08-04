import axios from "axios";

const GITHUB_URL = 'https://api.github.com';

export async function search(userName){

    let apiResponse=await fetch(`${GITHUB_URL}/search/users?q=${userName}`)
    let data=await apiResponse.json();
    return data;
}

export const getUserDetails = async (username) => {
  const response = await axios.get(`${GITHUB_URL}/users/${username}`);
  return response.data;
};