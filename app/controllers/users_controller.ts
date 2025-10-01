import type { HttpContext } from '@adonisjs/core/http'

import { UserService } from '#services/user_service'
import { createPostValidator } from '#validators/post';

export default class UsersController {

    public service:UserService = new UserService();

    public async createUser({request,response}:HttpContext){
        const payload = await createPostValidator.validate(request.all());


        return response.created(await this.service.postData(payload));
    }

    public async updateUser({}:HttpContext){}

    public async deleteUser({}:HttpContext){}

    public async getUser({}:HttpContext){}
}