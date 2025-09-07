import { Controller, Get, Param, Res, Header } from "@nestjs/common";
import { Response } from "express";
import { PreviewService } from "./preview.service";

@Controller("preview")
export class PreviewController {
    constructor(private readonly previewService: PreviewService) {}

    @Get(":username")
    @Header("Content-Type", "text/html")
    async getUserPreview(
        @Param("username") username: string,
        @Res() res: Response
    ) {
        try {
            const previewData =
                await this.previewService.generateUserPreview(username);

            const html = this.generateHtml(previewData);
            res.send(html);
        } catch (error) {
            const fallbackHtml = this.generateFallbackHtml(username);
            res.send(fallbackHtml);
        }
    }

    @Get(":username/sales")
    @Header("Content-Type", "text/html")
    async getSalesPreview(
        @Param("username") username: string,
        @Res() res: Response
    ) {
        try {
            const previewData =
                await this.previewService.generateSalesPreview(username);

            const html = this.generateHtml(previewData);
            res.send(html);
        } catch (error) {
            const fallbackHtml = this.generateFallbackHtml(
                `${username}'s Sales`
            );
            res.send(fallbackHtml);
        }
    }

    @Get(":username/wishlist")
    @Header("Content-Type", "text/html")
    async getWishlistPreview(
        @Param("username") username: string,
        @Res() res: Response
    ) {
        try {
            const previewData =
                await this.previewService.generateWishlistPreview(username);

            const html = this.generateHtml(previewData);
            res.send(html);
        } catch (error) {
            const fallbackHtml = this.generateFallbackHtml(
                `${username}'s Wishlist`
            );
            res.send(fallbackHtml);
        }
    }

    private generateHtml(previewData: any): string {
        return `
<!DOCTYPE html>
<html prefix="og: https://ogp.me/ns#">
<head>
    <title>${previewData.title}</title>
    <meta property="og:title" content="${previewData.title}" />
    <meta property="og:description" content="${previewData.description}" />
    <meta property="og:image" content="${previewData.image}" />
    <meta property="og:url" content="${previewData.url}" />
    <meta property="og:type" content="${previewData.type}" />
    <meta property="og:site_name" content="${previewData.siteName}" />
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${previewData.title}">
    <meta name="twitter:description" content="${previewData.description}">
    <meta name="twitter:image" content="${previewData.image}">
</head>
<body>
    <script>
        window.location.href = '${previewData.url}';
    </script>
</body>
</html>
    `.trim();
    }

    private generateFallbackHtml(title: string): string {
        return `
<!DOCTYPE html>
<html>
<head>
    <title>${title} | Manchae</title>
    <meta property="og:title" content="${title} | Manchae" />
    <meta property="og:description" content="K-Pop photocollection platform" />
    <meta property="og:image" content="https://i.ibb.co.co/default-avatar.png" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Manchae" />
</head>
<body>
    <script>
        window.location.href = '${process.env.FRONTEND_URL || "http://localhost:3001"}';
    </script>
</body>
</html>
    `.trim();
    }
}
