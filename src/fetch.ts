export async function downloadPage(url: string): Promise<string> {
    const response = await fetch(url, {headers: {"User-Agent": "MyBallBot/1.0"},
        signal: AbortSignal.timeout(10000), 
    });
    if (!response.ok) {
        throw new Error(`Could not open ${url} status: ${response.status}`)
    }

    return await response.text();
}