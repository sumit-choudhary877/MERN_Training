import { MailService } from '#services/mail_service';
import { validateMail } from '#validators/post';
import type { HttpContext } from '@adonisjs/core/http'
import mail from '@adonisjs/mail/services/main'


export default class MailSendsController {
    
    public service:MailService = new MailService()

    async mailSender({request,response}:HttpContext){
        try
        {
            const payload = await validateMail.validate(request.all());
            console.log(payload);

            const emailData = await this.service.mailSenderUser(payload);
            // const emailData = await mail.send((message) => {
            // message
            //     .to(payload.email)
            //     .from(`${process.env.SMTP_USERNAME}`)
            //     .subject('Test for mail sent by Adonis JS')
            //     .html(`<h2>You have received and email ${payload.email}</h2>`)
            // })

            return response.status(200).json({
                success:true,
                message:'mail send successfully',
                email:emailData
            })

        }
        catch(error)
        {
            return response.status(500).json({
                success:false,
                message:"mail sent not successfully",
                data:error
            })
        }
    }
}