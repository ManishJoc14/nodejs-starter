import { MESSAGES } from '../../constants/messages.js'
import { NotFoundError } from '../../shared/ApiError.js'
import { UserResponse } from '../auth/auth.types.js'
import { findUserById } from './user.repository.js'
import type { UserRecord } from './user.types.js'

const toUserResponse = (
  user: Pick<UserRecord, 'id' | 'name' | 'email' | 'createdAt' | 'updatedAt'>,
): UserResponse => ({
  id: user.id,
  name: user.name,
  email: user.email,
  createdAt: user.createdAt.toISOString(),
  updatedAt: user.updatedAt.toISOString(),
})

export const getUserProfile = async (userId: string): Promise<UserResponse> => {
  const user = await findUserById(userId)

  if (!user) {
    throw new NotFoundError(MESSAGES.USER_NOT_FOUND)
  }

  return toUserResponse(user)
}

export type { UserRecord } from './user.types.js'
