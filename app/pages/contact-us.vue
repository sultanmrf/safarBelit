<template>
    
<div class="container section-contact-us">

    <div class="header">

    <img src="/images/icons/contactUs/logo.png" class="logo">

    <div class="header-text">

        <h1>سـفر بـلیـط</h1>

        <p>یک بلیط تا شروع سفر</p>

    </div>

</div>


    <div class="content">

        <h2>

            برای دریافت مشاوره رایگان و راهنمایی رزرو
            <br>

            از طریق
            <span class="blue">
            شبکه‌های اجتماعی زیر
            </span>

            با ما در تماس

            <br>

            باشید.پشتیبانی ما ۲۴ ساعته در کنار شماست.

            <br>

            (روی لینک های زیر کلیک کنید.👇)

        </h2>





        <a href="https://eitaa.com/@Safarbelit_support" class="card">

            <img src="/images/icons/contactUs/eita.png" class="icon">

            <div class="title">

                <span class="black">لینک </span>
                <span class="orange">ایتا</span>

            </div>

        </a>


        <a href="https://splus.ir/safarbelit_support" class="card">
            <img src="/images/icons/contactUs/soroush.png" class="icon">
            <div class="title">
                <span class="black">لینک </span>
                <span class="soroush">سروش</span>
            </div>
        </a>

        <a href="https://rubika.ir/safarbelit" class="card">
            <img src="/images/icons/contactUs/rubika.png" class="icon">

            <div class="title">
                <span class="black">لینک </span>
                <span class="rubika">روبیکا</span>
            </div>
        </a>
    
        <a href="https://ble.ir/safarbelit_support" class="card">

            <img src="/images/icons/contactUs/bale.png" class="icon">

            <div class="title">

                <span class="black">لینک </span>
                <span class="bale">بله</span>

            </div>

        </a>





        <a href="https://t.me/safarbelit_support" class="card">

            <img src="/images/icons/contactUs/telegram.png" class="icon">

            <div class="title">

                <span class="black">لینک </span>
                <span class="telegram">تلگرام</span>

            </div>

        </a>





        <a href="https://api.whatsapp.com/send?phone=9153934053" class="card">

            <img src="/images/icons/contactUs/whatsapp.png" class="icon">

            <div class="title">

                <span class="black">لینک </span>
                <span class="whatsapp">واتساپ</span>

            </div>

        </a>





        <a href="tel:09153934053" class="card">

            <img src="/images/icons/contactUs/phone.png" class="icon">

            <div class="title">

                <span class="black">
۰۹۱۵-۳۹۳-۴۰۵۳
</span>

            </div>

        </a>

    </div>

</div>
</template>

<style scoped>


.section-contact-us a{
  font-weight: 600 !important;
}
.container{

    max-width:500px;

    margin:auto;

    background:white;

    min-height:100vh;

}

.header{

    display:flex;

    align-items:center;

    justify-content:center;

    gap:20px;

    padding:40px 20px;

}

.header-text{

    display:flex;

    flex-direction:column;

    text-align:right;

}

.logo{

    width:90px;

    height:90px;

    object-fit:contain;

}

.header h1{

    font-size:32px;

    margin:0;

}

.header p{

    font-size:18px;

    color:#666;

    margin-top:8px;

}

.content{

    background:#f5f5f5;

    padding:25px;

}

.content h2{

    text-align:center;

    line-height:2;

    font-size:22px;

    margin-bottom:30px;

    font-weight:500;

}

.blue{

    color:#192aea;

}

.card{

    background:#fff;

    border-radius:20px;

    display:flex;

    flex-direction:row-reverse;

    justify-content:space-between;

    align-items:center;

    padding:18px 22px;

    margin-bottom:18px;

    text-decoration:none;

    box-shadow:0 3px 12px rgba(0,0,0,.08);

    transition:.3s;

}

.card:hover{

    transform:translateY(-3px);

}

.icon{

    width:80px;

    height:80px;

    object-fit:contain;

}

.title{

    font-size:40px;

}

.black{

    color:#000;

}

.orange{

    color:#ff8400;

}

.soroush{

    color:#2b67ff;

}

.rubika{

    color:#e74b5b;

}

.bale{

    color:#53c9bb;

}

.telegram{

    color:#34a9ff;

}

.whatsapp{

    color:#30c958;

}

@media(max-width:500px){

.logo{

    width:90px;

}

.header h1{

    font-size:34px;

}

.content h2{

    font-size:18px;

}

.title{

    font-size:32px;

    text-align:right;

}

.icon{

    width:60px;

    height:60px;

}

}
</style>