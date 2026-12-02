<?php
// Receives the sales-call form from /apply, emails it and keeps a private copy.
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
function done($ok,$code=200){http_response_code($code);echo json_encode(['ok'=>$ok]);exit;}
if(($_SERVER['REQUEST_METHOD']??'')!=='POST')done(false,405);
$raw=file_get_contents('php://input',false,null,0,60000);
$d=json_decode($raw,true);
if(!is_array($d))done(false,400);
// Bots: hidden field filled, or form sent in under 4 seconds.
if(!empty($d['hp'])||(isset($d['ms'])&&(int)$d['ms']<4000))done(true);
function clean($v,$max=1500){
  if(is_array($v))$v=implode(', ',array_map(fn($x)=>is_scalar($x)?(string)$x:'',array_slice($v,0,20)));
  $v=is_scalar($v)?(string)$v:'';
  $v=preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u','',$v);
  return trim(mb_substr($v,0,$max));
}
$name=clean($d['name']??'',120);$biz=clean($d['business']??'',160);
$email=clean($d['email']??'',160);$wa=clean($d['whatsapp']??'',40);
if($name===''||$biz===''||!filter_var($email,FILTER_VALIDATE_EMAIL)||strlen(preg_replace('/\D/','',$wa))<10)done(false,422);
$fields=[
 'Name'=>$name,'Role'=>clean($d['role']??'',120),'Business'=>$biz,'City'=>clean($d['city']??'',120),
 'WhatsApp'=>$wa,'Email'=>$email,
 '--- ABOUT THE BUSINESS'=>'',
 'What they offer'=>clean($d['offer']??''),'Best customers'=>clean($d['customers']??''),
 'Team size'=>clean($d['teamSize']??'',60),'Anyone else decides'=>clean($d['otherDecider']??'',200),
 'Links'=>clean($d['links']??''),'How customers find them'=>clean($d['findYou']??'',400),
 'What happens when someone calls or messages'=>clean($d['whenContact']??''),
 '--- WHAT IS NOT WORKING'=>'',
 'Problems'=>clean($d['problems']??'',500),'More detail'=>clean($d['problemsNote']??''),
 'How long'=>clean($d['howLong']??'',200),'Lost per month'=>clean($d['lostPerMonth']??'',300),
 'Already tried'=>clean($d['tried']??''),'Cost over 6 months if nothing changes'=>clean($d['sixMonthCost']??''),
 '--- WHERE THEY WANT TO BE'=>'',
 'Goal in 6 months'=>clean($d['goal']??''),'Marketing spend now'=>clean($d['spend']??'',100),
 'Wants to start'=>clean($d['start']??'',100),'How they judge marketing spend'=>clean($d['decide']??''),
 '--- SOURCE'=>'',
 'utm_source'=>clean($d['source']??'',100),'utm_campaign'=>clean($d['campaign']??'',100),
 'Sent at (UTC)'=>gmdate('Y-m-d H:i'),
];
$body='';
foreach($fields as $k=>$v){
  if(strpos($k,'---')===0){$body.="\n".$k."\n";continue;}
  if($v!=='')$body.=$k.': '.$v."\n";
}
$saved=false;
$dir=dirname(__DIR__); // one level above public_html, not reachable from the web
$line=json_encode(['t'=>gmdate('c'),'data'=>$fields],JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES)."\n";
if(is_dir($dir)&&is_writable($dir)){$saved=@file_put_contents($dir.'/sales-call-leads.jsonl',$line,FILE_APPEND|LOCK_EX)!==false;}
$to='azan@genrationz.com';
$subject='New sales call form: '.preg_replace('/[\r\n]+/',' ',$biz).' ('.preg_replace('/[\r\n]+/',' ',$name).')';
$headers="From: Self Marketer AI <azan@genrationz.com>\r\nReply-To: ".$email."\r\nContent-Type: text/plain; charset=UTF-8\r\n";
$sent=@mail($to,'=?UTF-8?B?'.base64_encode($subject).'?=',$body,$headers);
done($sent||$saved);
