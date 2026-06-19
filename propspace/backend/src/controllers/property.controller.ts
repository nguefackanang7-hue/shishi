import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import { PropertyService } from '../services/property.service';

export class PropertyController {
    static async create(req: AuthRequest, res: Response) {
        try {
            const userId = req.user?.id;
            if (!userId) {
                return res.status(401).json({ error: 'Unauthorized access' });
            }

            const property = await PropertyService.create(userId, req.body);
            return res.status(201).json(property);
        } catch (error: any) {
            return res.status(400).json({ error: error.message || 'Listing creation failed' });
        }
    }

    static async getAll(req: Request, res: Response) {
        try {
            const { city, minPrice, maxPrice } = req.query;
            const properties = await PropertyService.getAll({
                city: city as string,
                minPrice: minPrice as string,
                maxPrice: maxPrice as string
            });
            return res.status(200).json(properties);
        } catch (error: any) {
            return res.status(400).json({ error: error.message || 'Listings retrieval failed' });
        }
    }

    static async getMyListings(req: AuthRequest, res: Response) {
        try {
            const userId = req.user?.id;
            if (!userId) {
                return res.status(401).json({ error: 'Unauthorized access' });
            }

            const properties = await PropertyService.getByAuthor(userId);
            return res.status(200).json(properties);
        } catch (error: any) {
            return res.status(400).json({ error: error.message || 'My listings retrieval failed' });
        }
    }

    static async getById(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const property = await PropertyService.getById(id);
            return res.status(200).json(property);
        } catch (error: any) {
            const status = error.statusCode || 404;
            return res.status(status).json({ error: error.message || 'Listing not found' });
        }
    }

    static async update(req: AuthRequest, res: Response) {
        try {
            const userId = req.user?.id;
            if (!userId) {
                return res.status(401).json({ error: 'Unauthorized access' });
            }

            const { id } = req.params;
            const property = await PropertyService.update(id, userId, req.body);
            return res.status(200).json(property);
        } catch (error: any) {
            const status = error.statusCode || 400;
            return res.status(status).json({ error: error.message || 'Listing update failed' });
        }
    }

    static async delete(req: AuthRequest, res: Response) {
        try {
            const userId = req.user?.id;
            if (!userId) {
                return res.status(401).json({ error: 'Unauthorized access' });
            }

            const { id } = req.params;
            const result = await PropertyService.delete(id, userId);
            return res.status(200).json(result);
        } catch (error: any) {
            const status = error.statusCode || 400;
            return res.status(status).json({ error: error.message || 'Listing deletion failed' });
        }
    }
}
