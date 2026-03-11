<?php
$to = "tpgoessu@gmail.com"; 
$subject = "Новая заявка с сайта АЛЬФ";

$name = $_POST['name'];
$phone = $_POST['phone'];
$message = $_POST['message'];
$from_where = $_POST['form_type']; 

$body = "Источник: $from_where\n"; 
$body .= "Имя: $name\n";
$body .= "Телефон: $phone\n";
$body .= "Ситуация: $message";

$headers = "From: no-reply@alf-nsk.ru\r\n";
$headers .= "Content-Type: text/plain; charset=utf-8\r\n";

if (mail($to, $subject, $body, $headers)) {
    http_response_code(200); 
    echo "Успех";
} else {
    http_response_code(500); 
    echo "Ошибка";
}
?>