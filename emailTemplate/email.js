const emailTemplate = (course) => {
  return `
    <!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <title>New Course: ${course.title}</title>
  </head>
  <body style="margin:0; padding:0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
    <table width="100%" cellpadding="0" cellspacing="0" border="0">
      <tr>
        <td align="center" style="padding: 20px 0;">
          <table width="600" cellpadding="20" cellspacing="0" border="0" style="background-color: #ffffff; border:1px solid #ddd; border-radius: 8px;">
            <tr>
              <td align="center" style="padding-bottom: 0;">
                <h1 style="margin:16px 0; font-size:24px; color:#333333;">${
                  course.title
                }</h1>
              </td>
            </tr>
            <tr>
              <td align="center" style="padding: 0 0 20px 0;">
                <img
                  src="cid:courseImg"
                  alt="Course image"
                  style="display: block; width:100%; height:auto; border:0; margin: 0 auto;"
                />
              </td>
            </tr>
            <tr>
              <td style="color: #555555; font-size: 16px; line-height: 1.5;">
                ${course.description}
              </td>
            </tr>
            <tr>
              <td align="center" style="padding-top: 20px;">
                <a
                  href="${course.link || "#"}"
                  style="background-color:#007bff; color:#ffffff; text-decoration:none; padding:12px 24px; border-radius:4px; display:inline-block; font-size: 16px;"
                >
                  View Course
                </a>
              </td>
            </tr>
            <tr>
              <td style="padding-top: 30px; font-size:12px; color:#888888; text-align:center;">
                You are receiving this email because you subscribed. <br/>
                <a href="${
                  course.unsubscribeUrl || "#"
                }" style="color:#888888; text-decoration: underline;">Unsubscribe</a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
};

export default emailTemplate;
