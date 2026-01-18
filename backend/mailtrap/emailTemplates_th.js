export const VERIFICATION_EMAIL_TEMPLATE = `
<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ยืนยันอีเมลของคุณ</title>
</head>
<body style="font-family: 'Sarabun', 'Tahoma', sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background-color: #4CAF50; padding: 20px; text-align: center;">
    <h1 style="color: white; margin: 0;">ยืนยันอีเมลของคุณ</h1>
  </div>
  <div style="background-color: #f9f9f9; padding: 20px; border-radius: 0 0 5px 5px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
    <p>สวัสดี</p>
    <p>ขอบคุณที่สมัครสมาชิก! รหัสยืนยันของคุณคือ:</p>
    <div style="text-align: center; margin: 30px 0;">
      <span style="font-size: 32px; font-weight: bold; letter-spacing: 5px; color: #4CAF50;">{verificationCode}</span>
    </div>
    <p>กรุณากรอกรหัสนี้ในหน้ายืนยันเพื่อให้การสมัครสมาชิกเสร็จสมบูรณ์</p>
    <p>รหัสนี้จะหมดอายุใน 15 นาที เพื่อความปลอดภัย</p>
    <p>หากคุณไม่ได้สร้างบัญชีกับเรา กรุณาเพิกเฉยต่ออีเมลนี้</p>
    <p>ด้วยความเคารพ<br>ทีมงาน</p>
  </div>
  <div style="text-align: center; margin-top: 20px; color: #888; font-size: 0.8em;">
    <p>นี่คือข้อความอัตโนมัติ กรุณาอย่าตอบกลับอีเมลนี้</p>
  </div>
</body>
</html>
`;

export const WELCOME_EMAIL_TEMPLATE = `
<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ยินดีต้อนรับสู่ โปรแกรม DCM</title>
</head>
<body style="font-family: 'Sarabun', 'Tahoma', sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background-color: #4CAF50; padding: 20px; text-align: center;">
    <h1 style="color: white; margin: 0;">ยินดีต้อนรับ คุณ {name}</h1>
  </div>
  <div style="background-color: #f9f9f9; padding: 20px; border-radius: 0 0 5px 5px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
     
    <p>ขอบคุณที่สมัครสมาชิก!</p> 
    
    <p>ด้วยความเคารพ<br>ทีมงาน</p>
  </div>
  <div style="text-align: center; margin-top: 20px; color: #888; font-size: 0.8em;">
    <p>นี่คือข้อความอัตโนมัติ กรุณาอย่าตอบกลับอีเมลนี้</p>
  </div>
</body>
</html>
`;

export const PASSWORD_RESET_SUCCESS_TEMPLATE = `
<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>รีเซ็ตรหัสผ่านสำเร็จ</title>
</head>
<body style="font-family: 'Sarabun', 'Tahoma', sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background-color: #4CAF50; padding: 20px; text-align: center;">
    <h1 style="color: white; margin: 0;">รีเซ็ตรหัสผ่านสำเร็จ</h1>
  </div>
  <div style="background-color: #f9f9f9; padding: 20px; border-radius: 0 0 5px 5px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
    <p>สวัสดี</p>
    <p>เราเขียนมาเพื่อยืนยันว่ารหัสผ่านของคุณได้รับการรีเซ็ตเรียบร้อยแล้ว</p>
    <div style="text-align: center; margin: 30px 0;">
      <div style="background-color: #4CAF50; color: white; width: 50px; height: 50px; line-height: 50px; border-radius: 50%; display: inline-block; font-size: 30px;">
        ✓
      </div>
    </div>
    <p>หากคุณไม่ได้เป็นผู้ขอรีเซ็ตรหัสผ่านนี้ กรุณาติดต่อทีมสนับสนุนของเราทันที</p>
    <p>เพื่อความปลอดภัย เราแนะนำให้คุณ:</p>
    <ul>
      <li>ใช้รหัสผ่านที่แข็งแกร่งและไม่ซ้ำกัน</li>
      <li>เปิดใช้การยืนยันตัวตนสองขั้นตอนหากมี</li>
      <li>หลีกเลี่ยงการใช้รหัสผ่านเดียวกันในหลายเว็บไซต์</li>
    </ul>
    <p>ขอบคุณที่ช่วยเรารักษาความปลอดภัยของบัญชีคุณ</p>
    <p>ด้วยความเคารพ<br>ทีมงาน</p>
  </div>
  <div style="text-align: center; margin-top: 20px; color: #888; font-size: 0.8em;">
    <p>นี่คือข้อความอัตโนมัติ กรุณาอย่าตอบกลับอีเมลนี้</p>
  </div>
</body>
</html>
`;

export const PASSWORD_RESET_REQUEST_TEMPLATE = `
<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>รีเซ็ตรหัสผ่านของคุณ</title>
</head>
<body style="font-family: 'Sarabun', 'Tahoma', sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background-color: #4CAF50; padding: 20px; text-align: center;">
    <h1 style="color: white; margin: 0;">รีเซ็ตรหัสผ่าน</h1>
  </div>
  <div style="background-color: #f9f9f9; padding: 20px; border-radius: 0 0 5px 5px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
    <p>สวัสดี</p>
    <p>เราได้รับคำขอรีเซ็ตรหัสผ่านของคุณ หากคุณไม่ได้เป็นผู้ขอรีเซ็ตรหัสผ่านนี้ กรุณาเพิกเฉยต่ออีเมลนี้</p>
    <p>เพื่อรีเซ็ตรหัสผ่านของคุณ กรุณาคลิกปุ่มด้านล่าง:</p>
    <div style="text-align: center; margin: 30px 0;">
      <a href="{resetURL}" style="background-color: #4CAF50; color: white; padding: 12px 20px; text-decoration: none; border-radius: 5px; font-weight: bold;">รีเซ็ตรหัสผ่าน</a>
    </div>
    <p>ลิงก์นี้จะหมดอายุใน 1 ชั่วโมง เพื่อความปลอดภัย</p>
    <p>ด้วยความเคารพ<br>ทีมงาน</p>
  </div>
  <div style="text-align: center; margin-top: 20px; color: #888; font-size: 0.8em;">
    <p>นี่คือข้อความอัตโนมัติ กรุณาอย่าตอบกลับอีเมลนี้</p>
  </div>
</body>
</html>
`;
