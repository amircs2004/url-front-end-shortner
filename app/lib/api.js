NOTE: "when the compiler says no module found in a file u just have to add exports ";
NOTE: "i will use this folder to api filde caller to call all bakcend controllers ";
NOTE: " The `redirectUrl` function is designed to fetch analytics data for a given URL ID. It sends a GET request to the specified endpoint and returns the response as JSON. If the response is not successful, it throws an error with a message indicating the failure.";

export const base_url = "https://urlshortner-sand.vercel.app/api";

export const shortenUrl = async (longUrl, userId) => {
  try {
    const response = await fetch(`${base_url}/short`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ longUrl: longUrl, userId: userId }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || "Failed to shorten URL");
    }
    return await response.json();
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};

export const getUrlAnalytics = async (urlId) => {
  const response = await fetch(`${base_url}/api/analytics/${urlId}`);
  return await response.json(); // Valid: Backend sends JSON
};

export const register = async (userData) => {
  try {
    const response = await fetch(`${base_url}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message);
    } 

    return await response.json()
  } catch (error) {
      console.error("API Error:", error);
    throw error;
  }
};
export async function login  (userData){
try{
const response = await fetch (`${base_url}/auth/login` , {
    method :"POST" ,
    headers : {"Content-Type" : "application/json"}, 
    body :JSON.stringify(userData)  ,
    credentials: "include" // Added critical cookies flag
})
if (!response.ok) {
       const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message ); 
}
 return await response.json()
}catch(error) {
    console.error("API Error:", error);
    throw error;
}
} 
export async function logout() {
try {
  const response = await fetch(`${base_url}/auth/logout` , {
    method: "POST",
      headers: { 
        "Content-Type": "application/json" 
      },
      credentials: "include"
       //"NOTE:CRITICAL: Tells the browser to allow the backend to delete the cookie!"
    });
if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || "Logout failed");
    }
    return await response.json()
}catch(error) {
console.error("API Logout Error:", error);
    throw error;
}
} 