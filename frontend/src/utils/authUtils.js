import BASE_URL from "./constants";

export const checkAuth = async () => {
    try {
      const res = await fetch(`${BASE_URL}/api/auth/check`, {
        credentials: "include",
      });
  
      const data = await res.json();
      return data.authenticated; // Should return true if logged in
    } catch (error) {
      console.error("Auth check failed:", error);
      return false;
    }
  };
  