import mail from '@adonisjs/mail/services/main'


export class MailService {
  
  async mailSenderUser(data:{email:string})
  {
    const emailAddress = data.email;

    console.log('email:',emailAddress);
     /**
     * For demonstration only. You should validate the data
     * before storing it inside the database.
     */

    return await mail.send((message) => {
      message
        .to(emailAddress)
        .from(`${process.env.SMTP_USERNAME}`)
        .subject('Test for mail sent by Adonis JS')
        .html(`<h2>You have received and email from our platfrom mail ${process.env.SMTP_USERNAME} to your email${emailAddress}</h2>`)
    })
  }

  }
