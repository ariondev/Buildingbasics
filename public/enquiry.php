<?php
// Receives the website's enquiry forms and emails them to the business mailbox.
declare(strict_types=1);

const MAILBOX = 'info@buildingbasics.co.za';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function finish(int $status, bool $ok): never
{
    http_response_code($status);
    echo json_encode(['ok' => $ok]);
    exit;
}

// One-line value: control characters removed so a field can never add email headers.
function field(string $name, int $max): string
{
    $value = $_POST[$name] ?? '';
    if (!is_string($value) || strlen($value) > $max * 4) {
        finish(422, false);
    }
    return trim((string) preg_replace('/[\x00-\x1F\x7F]+/', ' ', $value));
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    finish(405, false);
}

// Hidden field that people never see. If it is filled in, the sender is a bot.
if (field('website', 200) !== '') {
    finish(200, true);
}

$form = field('form', 20);
$name = field('name', 100);
$phone = field('phone', 20);
if (!in_array($form, ['callback', 'quote'], true) || strlen($name) < 2 || !preg_match('/^[0-9 +()-]{9,20}$/', $phone)) {
    finish(422, false);
}

$lines = ["Name: $name", "Phone: $phone"];
$headers = [
    'From' => 'Building Basics website <' . MAILBOX . '>',
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=utf-8',
    'Content-Transfer-Encoding' => 'base64',
];

if ($form === 'quote') {
    $email = field('email', 255);
    $suburb = field('suburb', 100);
    $service = field('service', 100);
    $message = $_POST['message'] ?? '';
    if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($suburb) < 2 || $service === ''
        || !is_string($message) || strlen($message) > 4000) {
        finish(422, false);
    }
    array_push($lines, "Email: $email", "Property suburb / town: $suburb", "Service: $service", '', 'Notes:', trim($message) ?: '(none)');
    $headers['Reply-To'] = $email;
    $subject = 'Website quote request';
} else {
    $subject = 'Website call-back request';
}

$body = chunk_split(base64_encode(implode("\r\n", $lines)));
$sent = mail(MAILBOX, $subject, $body, $headers, '-f' . MAILBOX);
finish($sent ? 200 : 502, $sent);
