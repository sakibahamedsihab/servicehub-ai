import { type Request, type Response } from "express";

// Mock upload signature generator endpoint
export const getUploadSignature = (req: Request, res: Response) => {
  res.json({
    timestamp: Math.round(Date.now() / 1000),
    signature: "mock_signature_for_testing",
    cloudName: "mock_cloud",
    apiKey: "mock_api_key",
    isMock: true,
  });
};
