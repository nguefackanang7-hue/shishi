import Property from '../models/Property';

export class PropertyService {
    static async create(userId: string, data: any) {
        const { title, description, price, city, country, propertyType, imageUrls } = data;
        
        if (!title || !description || price === undefined || !city || !country || !propertyType) {
            throw new Error('All property details are required');
        }

        if (Number(price) < 0) {
            throw new Error('Price cannot be negative');
        }

        const property = new Property({
            title,
            description,
            price: Number(price),
            city,
            country,
            propertyType,
            imageUrls: imageUrls || [],
            author: userId
        });

        await property.save();
        return property;
    }

    static async getAll(filters: { city?: string; minPrice?: string; maxPrice?: string }) {
        const query: any = {};

        if (filters.city) {
            query.city = { $regex: filters.city, $options: 'i' };
        }

        if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
            query.price = {};
            if (filters.minPrice !== undefined && filters.minPrice !== '') {
                query.price.$gte = Number(filters.minPrice);
            }
            if (filters.maxPrice !== undefined && filters.maxPrice !== '') {
                query.price.$lte = Number(filters.maxPrice);
            }
            // Remove the price key if it ended up empty
            if (Object.keys(query.price).length === 0) {
                delete query.price;
            }
        }

        return Property.find(query)
            .populate('author', 'username email profileName phoneNumber avatarUrl')
            .sort({ createdAt: -1 });
    }

    static async getByAuthor(userId: string) {
        return Property.find({ author: userId })
            .populate('author', 'username email profileName phoneNumber avatarUrl')
            .sort({ createdAt: -1 });
    }

    static async getById(id: string) {
        const property = await Property.findById(id)
            .populate('author', 'username email profileName phoneNumber avatarUrl');
        if (!property) {
            const err = new Error('Property listing not found');
            (err as any).statusCode = 404;
            throw err;
        }
        return property;
    }

    static async update(id: string, userId: string, data: any) {
        const property = await Property.findById(id);
        if (!property) {
            const err = new Error('Property listing not found');
            (err as any).statusCode = 404;
            throw err;
        }

        // Object ownership validation
        if (property.author.toString() !== userId) {
            const err = new Error('Forbidden. You do not own this listing.');
            (err as any).statusCode = 403;
            throw err;
        }

        const { title, description, price, city, country, propertyType, imageUrls } = data;
        
        if (title !== undefined) property.title = title;
        if (description !== undefined) property.description = description;
        if (price !== undefined) {
            if (Number(price) < 0) {
                throw new Error('Price cannot be negative');
            }
            property.price = Number(price);
        }
        if (city !== undefined) property.city = city;
        if (country !== undefined) property.country = country;
        if (propertyType !== undefined) property.propertyType = propertyType;
        if (imageUrls !== undefined) property.imageUrls = imageUrls;

        await property.save();
        return property;
    }

    static async delete(id: string, userId: string) {
        const property = await Property.findById(id);
        if (!property) {
            const err = new Error('Property listing not found');
            (err as any).statusCode = 404;
            throw err;
        }

        // Object ownership validation
        if (property.author.toString() !== userId) {
            const err = new Error('Forbidden. You do not own this listing.');
            (err as any).statusCode = 403;
            throw err;
        }

        await Property.findByIdAndDelete(id);
        return { message: 'Property listing deleted successfully' };
    }
}
