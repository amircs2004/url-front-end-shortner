const base_url = "https://urlshortner-sand.vercel.app/api";

export const shortenUrl = async (longUrl , userId) => {
    try {
        const response = await fetch(`${base_url}/short`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ longUrl: longUrl  , 
                userId : userId
            })
        });
        
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || 'Failed to shorten URL');
        }
        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
} 
export const getUrlAnalytics = async (shortCode) => {
  try {
    const response = await fetch(`${BASE_URL}/analytics/${shortCode}`);
    
    if (!response.ok) throw new Error('Failed to fetch analytics');
    
    return await response.json();
  } catch (error) {
    console.error('API Error in getUrlAnalytics:', error);
    throw error;
  }
};