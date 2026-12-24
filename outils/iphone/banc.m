// banc.m : ouvre une page dans le WebKit d'iPhone livré avec macOS (app Mac Catalyst, sans Xcode ni simulateur) et la photographie vue par vue.
// Pourquoi : Safari sur iPhone n'applique pas `zoom` au texte, impose une taille minimale et répartit autrement les colonnes. Chrome ne montre rien de tout ça.
// Usage direct : banc <largeur> <hauteur> <dossier> <vues|rien> pages… ; en pratique, passer par photos.sh ou sonder.sh.
// env : BASE, COOKIE (fichier « nom=valeur »), JSAV (fichier JS lancé après le chargement), EXPR (JS dont on imprime le résultat, avec « return »),
//       ATT (ms par vue), PAS (px entre deux vues), YS (positions, séparées par des virgules), ECH (échelle), IDEM=1 (réglage de texte de l'iPad), VISIBLE=1
#import <UIKit/UIKit.h>
#import <WebKit/WebKit.h>
#import <objc/message.h>
static NSString *E(const char *k, NSString *d){ const char *v=getenv(k); return v&&*v?@(v):d; }
static void tourne(double s){ NSDate *f=[NSDate dateWithTimeIntervalSinceNow:s]; while(f.timeIntervalSinceNow>0)[NSRunLoop.currentRunLoop runMode:NSDefaultRunLoopMode beforeDate:[NSDate dateWithTimeIntervalSinceNow:0.02]]; }
@interface D:UIResponder<UIApplicationDelegate,WKNavigationDelegate>
@property(strong)UIWindow*window; @property(strong)WKWebView*w; @property BOOL charge; @end
@implementation D
-(void)webView:(WKWebView*)w didFinishNavigation:(WKNavigation*)n{ self.charge=YES; }
-(void)webView:(WKWebView*)w didFailProvisionalNavigation:(WKNavigation*)n withError:(NSError*)e{ fprintf(stderr,"ECHEC %s\n",e.localizedDescription.UTF8String); self.charge=YES; }
-(id)js:(NSString*)s{ __block BOOL fini=NO; __block id r=nil; [self.w callAsyncJavaScript:s arguments:@{} inFrame:nil inContentWorld:WKContentWorld.pageWorld completionHandler:^(id x,NSError*e){ r=x?:(e?[@"ERR " stringByAppendingString:([e.userInfo[@"WKJavaScriptExceptionMessage"] description]?:e.localizedDescription)]:nil); fini=YES; }]; NSDate*f=[NSDate dateWithTimeIntervalSinceNow:40]; while(!fini&&f.timeIntervalSinceNow>0)tourne(0.02); return r; }
-(void)photo:(NSString*)chemin{ __block BOOL fini=NO; WKSnapshotConfiguration*c=[WKSnapshotConfiguration new]; c.rect=self.w.bounds; c.snapshotWidth=@(self.w.bounds.size.width*[E("ECH",@"1") doubleValue]); c.afterScreenUpdates=YES;
  [self.w takeSnapshotWithConfiguration:c completionHandler:^(UIImage*i,NSError*e){ if(i)[UIImageJPEGRepresentation(i,0.86) writeToFile:chemin atomically:YES]; else fprintf(stderr,"photo %s\n",e.localizedDescription.UTF8String); fini=YES; }]; NSDate*f=[NSDate dateWithTimeIntervalSinceNow:15]; while(!fini&&f.timeIntervalSinceNow>0)tourne(0.02); }
-(BOOL)application:(UIApplication*)a didFinishLaunchingWithOptions:(NSDictionary*)o{ [self performSelector:@selector(va) withObject:nil afterDelay:0.1]; return YES; }
-(void)va{
  NSArray<NSString*>*g=NSProcessInfo.processInfo.arguments; double L=g[1].doubleValue,H=g[2].doubleValue; NSString*dos=g[3],*mode=g[4];
  WKWebViewConfiguration*c=[WKWebViewConfiguration new]; c.websiteDataStore=WKWebsiteDataStore.nonPersistentDataStore; c.defaultWebpagePreferences.preferredContentMode=WKContentModeMobile;
  SEL lf=NSSelectorFromString(@"_features"), se=NSSelectorFromString(@"_setEnabled:forFeature:");
  if(!getenv("IDEM")) for(id f in ((NSArray*(*)(id,SEL))objc_msgSend)(WKPreferences.class,lf)) if([[f valueForKey:@"key"] isEqual:@"TextAutosizingUsesIdempotentMode"]) ((void(*)(id,SEL,BOOL,id))objc_msgSend)(c.preferences,se,NO,f);
  self.w=[[WKWebView alloc]initWithFrame:CGRectMake(0,0,L,H) configuration:c]; self.w.navigationDelegate=self; self.w.scrollView.contentInsetAdjustmentBehavior=UIScrollViewContentInsetAdjustmentNever;
  self.w.customUserAgent=@"Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";
  self.window=[[UIWindow alloc]initWithFrame:CGRectMake(0,0,MAX(L,800),MAX(H,844))]; UIViewController*vc=[UIViewController new]; self.window.rootViewController=vc; [vc.view addSubview:self.w]; self.window.hidden=NO;
  tourne(0.3);
  id app=((id(*)(id,SEL))objc_msgSend)(NSClassFromString(@"NSApplication"),NSSelectorFromString(@"sharedApplication"));
  if(!getenv("VISIBLE")) for(id f in [app valueForKey:@"windows"]){ ((void(*)(id,SEL,double))objc_msgSend)(f,NSSelectorFromString(@"setAlphaValue:"),0.0); ((void(*)(id,SEL,BOOL))objc_msgSend)(f,NSSelectorFromString(@"setIgnoresMouseEvents:"),YES); }
  NSString*base=E("BASE",@"https://omegaai.fr"); NSString*ck=E("COOKIE",nil);
  if(ck){ for(NSString*l in [[NSString stringWithContentsOfFile:ck encoding:4 error:nil] componentsSeparatedByString:@";"]){ NSString*t=[l stringByTrimmingCharactersInSet:NSCharacterSet.whitespaceAndNewlineCharacterSet]; NSRange e=[t rangeOfString:@"="]; if(e.location==NSNotFound)continue;
    NSHTTPCookie*k=[NSHTTPCookie cookieWithProperties:@{NSHTTPCookieName:[t substringToIndex:e.location],NSHTTPCookieValue:[t substringFromIndex:e.location+1],NSHTTPCookieDomain:[NSURL URLWithString:base].host,NSHTTPCookiePath:@"/",NSHTTPCookieSecure:@"TRUE"}]; __block BOOL f=NO; [c.websiteDataStore.httpCookieStore setCookie:k completionHandler:^{f=YES;}]; while(!f)tourne(0.02);} }
  double att=[E("ATT",@"350") doubleValue]/1000, pas=[E("PAS",[@(H-64) stringValue]) doubleValue]; NSString*jsav=E("JSAV",nil),*expr=E("EXPR",nil);
  for(NSUInteger i=5;i<g.count;i++){ NSString*p=g[i]; self.charge=NO; [self.w loadRequest:[NSURLRequest requestWithURL:[NSURL URLWithString:[p hasPrefix:@"http"]||[p hasPrefix:@"file"]?p:[base stringByAppendingString:p]]]];
    NSDate*f=[NSDate dateWithTimeIntervalSinceNow:45]; while(!self.charge&&f.timeIntervalSinceNow>0)tourne(0.05);
    [self js:@"await document.fonts.ready; await new Promise(r=>setTimeout(r,900)); return 1"];
    if(jsav){ id r=[self js:[NSString stringWithContentsOfFile:jsav encoding:4 error:nil]]; if([r isKindOfClass:NSString.class]&&[r hasPrefix:@"ERR"])printf("jsav %s\n",[r UTF8String]); tourne(0.4);}    
    double h=[[self js:@"return document.documentElement.scrollHeight"] doubleValue]; NSString*nom=[p isEqual:@"/"]?@"accueil":[[p stringByTrimmingCharactersInSet:[NSCharacterSet characterSetWithCharactersInString:@"/"]] stringByReplacingOccurrencesOfString:@"/" withString:@"_"];
    int n=0; if(![mode isEqual:@"rien"]){ NSMutableArray*ys=[NSMutableArray new]; NSString*Y=E("YS",nil); if(Y)for(NSString*y in [Y componentsSeparatedByString:@","])[ys addObject:@(y.doubleValue)]; else for(double y=0;y<h;y+=pas){[ys addObject:@(MIN(y,MAX(0,h-H)))]; if(y>=h-H)break;}
      for(NSNumber*y in ys){ [self js:[NSString stringWithFormat:@"window.scrollTo({top:%@,behavior:'instant'}); await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))); return 1",y]]; tourne(att); [self photo:[NSString stringWithFormat:@"%@/%@-%05d.jpg",dos,nom,y.intValue]]; n++; } }
    printf("### %s %.0f px, %.1f vues, %d photos\n",p.UTF8String,h,h/H,n);
    if(expr){ id r=[self js:expr]; if(r&&![r isKindOfClass:NSString.class]){ NSData*d=[NSJSONSerialization isValidJSONObject:r]?[NSJSONSerialization dataWithJSONObject:r options:NSJSONWritingWithoutEscapingSlashes error:nil]:nil; r=d?[[NSString alloc]initWithData:d encoding:4]:[r description]; } printf("%s\n",r?[r UTF8String]:"(rien)"); }
    fflush(stdout); }
  exit(0); }
@end
int main(int c,char**v){ @autoreleasepool{ if(c<6){puts("banc largeur hauteur dossier mode pages…");return 1;} return UIApplicationMain(c,v,nil,@"D"); } }
