import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common'
import { Reflector } from '@nestjs/core'
import { Roles } from '../decorators/roles.decorator'

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.get(Roles, context.getHandler())

    if (!requiredRoles) {
      return true
    }

    const request = context.switchToHttp().getRequest()
    const authHeader = request.headers.authorization

    if (!authHeader) {
      throw new ForbiddenException('Authorization header not found')
    }

    let userRole = ''

    if (authHeader === 'admin-token') {
      userRole = 'admin'
    } else if (authHeader === 'user-token') {
      userRole = 'user'
    }

    const hasRole = requiredRoles.includes(userRole)

    if (!hasRole) {
      throw new ForbiddenException('Only admin can access this route')
    }

    return true
  }
}