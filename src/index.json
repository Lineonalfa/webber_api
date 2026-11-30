export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);

    // Welcome endpoint
    if (url.pathname === "/") {
      return Response.json({
        message: "Backend Worker API is running",
        status: "success",
        service: "Backend Worker API"
      });
    }

    // Health check endpoint
    if (url.pathname === "/health") {
      return Response.json({
        status: "healthy",
        timestamp: new Date().toISOString()
      });
    }

    // Example API endpoint
    if (url.pathname === "/api") {
      return Response.json({
        message: "API is working"
      });
    }

    return Response.json(
      { error: "Endpoint not found" },
      { status: 404 }
    );
  }
};
