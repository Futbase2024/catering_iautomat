import { Controller } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { KitchenService } from './kitchen.service';

@ApiTags('kitchen')
@Controller('kitchen')
export class KitchenController {
  constructor(private readonly kitchenService: KitchenService) {}
}
