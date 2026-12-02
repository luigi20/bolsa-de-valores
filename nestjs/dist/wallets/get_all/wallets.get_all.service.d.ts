import { PrismaService } from '../../infra/prisma.service';
export declare class WalletsGetAllService {
    private readonly prismaService;
    constructor(prismaService: PrismaService);
    execute(): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
    }[]>;
}
