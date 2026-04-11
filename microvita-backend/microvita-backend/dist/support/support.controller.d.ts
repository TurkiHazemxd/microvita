export declare class SupportController {
    sendSupportMessage(req: any, body: {
        message: string;
    }): Promise<{
        success: boolean;
        message: string;
    }>;
}
