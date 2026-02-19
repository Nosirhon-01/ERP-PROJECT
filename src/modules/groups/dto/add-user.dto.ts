import { ApiProperty } from '@nestjs/swagger';

export class AddUserToGroupDto {
  @ApiProperty({ description: 'ID of the user (student) to add to the group' })
  user_id: number;
}
