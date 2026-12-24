// defile.m : fait descendre une page comme au doigt, dans le WebKit d'iPhone livré avec macOS (voir banc.m), et relève la mémoire qu'elle prend.
// Pourquoi : un iPhone recharge tout seul une page trop lourde (« à chaque fois qu'on descend ça réinitialise la page », Teo, 24/12/2026). Un Mac ne le fait
// pas : il faut lire le chiffre. Repère du 24/12 : 257 Mo pour scale.com, 1 150 pour notre accueil fautif, 360 après correction.
// Usage direct : defile <largeur> <hauteur> <px par image> pages… ; en pratique, passer par memoire.sh.
// env : BASE, COOKIE (fichier « nom=valeur »), DENSITE (3 ; 2 pour un iPad), IDEM=1 (iPad), JSAV (fichier JS lancé après le chargement),
//       CALQUES (positions où lister ce que la page garde à part, séparées par des virgules), N (combien en lister), DETAIL=1 (une ligne par seconde)
#import <UIKit/UIKit.h>
#import <WebKit/WebKit.h>
#import <objc/message.h>
#include <sys/resource.h>
extern int proc_pid_rusage(int pid, int flavor, rusage_info_t *buffer);
static double mo(int pid){ struct rusage_info_v4 r; memset(&r,0,sizeof r); return pid>0&&!proc_pid_rusage(pid,RUSAGE_INFO_V4,(rusage_info_t*)&r)?r.ri_phys_footprint/1048576.0:-1; }
static void tourne(double s){ NSDate *f=[NSDate dateWithTimeIntervalSinceNow:s]; while(f.timeIntervalSinceNow>0)[NSRunLoop.currentRunLoop runMode:NSDefaultRunLoopMode beforeDate:[NSDate dateWithTimeIntervalSinceNow:0.004]]; }
static void marche(CALayer*l,CALayer*racine,NSMutableArray*t){ double e=l.contentsScale>0?l.contentsScale:1,m=l.contents?l.bounds.size.width*l.bounds.size.height*e*e*4/1048576.0:0;
  if(m>0){ CGRect r=[l convertRect:l.bounds toLayer:racine]; [t addObject:@[@(m),[NSString stringWithFormat:@"%.0fx%.0f @%.2g, vu %.0fx%.0f à y%.0f  %@",l.bounds.size.width,l.bounds.size.height,e,r.size.width,r.size.height,r.origin.y,l.name?:@""]]]; }
  for(CALayer*x in l.sublayers)marche(x,racine,t); }
@interface D:UIResponder<UIApplicationDelegate,WKNavigationDelegate>
@property(strong)UIWindow*window; @property(strong)WKWebView*w; @property BOOL charge,morte; @end
@implementation D
-(void)webView:(WKWebView*)w didFinishNavigation:(WKNavigation*)n{ self.charge=YES; }
-(void)webView:(WKWebView*)w didFailProvisionalNavigation:(WKNavigation*)n withError:(NSError*)e{ fprintf(stderr,"ECHEC %s\n",e.localizedDescription.UTF8String); self.charge=YES; }
-(void)webViewWebContentProcessDidTerminate:(WKWebView*)w{ self.morte=YES; }
-(id)js:(NSString*)s{ __block BOOL fini=NO; __block id r=nil; [self.w callAsyncJavaScript:s arguments:@{} inFrame:nil inContentWorld:WKContentWorld.pageWorld completionHandler:^(id x,NSError*e){ r=x?:e.localizedDescription; fini=YES; }]; NSDate*f=[NSDate dateWithTimeIntervalSinceNow:30]; while(!fini&&f.timeIntervalSinceNow>0)tourne(0.02); return r; }
-(void)calques:(double)y page:(double)m{ NSMutableArray*t=[NSMutableArray new]; CALayer*r=self.w.scrollView.layer; marche(r,r,t); double tot=0; for(NSArray*x in t)tot+=[x[0] doubleValue]; [t sortUsingComparator:^(NSArray*a,NSArray*b){ return [b[0] compare:a[0]]; }];
  printf("  à y %.0f (page %.0f Mo) : %lu morceaux gardés à part, %.0f Mo\n",y,m,(unsigned long)t.count,tot); int n=getenv("N")?atoi(getenv("N")):8; for(int i=0;i<n&&i<t.count;i++)printf("    %6.1f Mo  %s\n",[t[i][0] doubleValue],[t[i][1] UTF8String]); }
-(BOOL)application:(UIApplication*)a didFinishLaunchingWithOptions:(NSDictionary*)o{ [self performSelector:@selector(va) withObject:nil afterDelay:0.1]; return YES; }
-(void)va{
  NSArray<NSString*>*g=NSProcessInfo.processInfo.arguments; double L=g[1].doubleValue,H=g[2].doubleValue,pas=g[3].doubleValue; NSString*base=getenv("BASE")?@(getenv("BASE")):@"https://omegaai.fr";
  for(NSUInteger i=4;i<g.count;i++){ self.charge=self.morte=NO; NSString*u=[g[i] hasPrefix:@"http"]?g[i]:[base stringByAppendingString:g[i]];
    /* une vue neuve par page : chacune a son processus, donc son propre chiffre */
    WKWebViewConfiguration*c=[WKWebViewConfiguration new]; c.websiteDataStore=WKWebsiteDataStore.nonPersistentDataStore; c.defaultWebpagePreferences.preferredContentMode=WKContentModeMobile;
    SEL lf=NSSelectorFromString(@"_features"),se=NSSelectorFromString(@"_setEnabled:forFeature:"),so=NSSelectorFromString(@"_setOverrideDeviceScaleFactor:");
    if(!getenv("IDEM"))for(id f in ((NSArray*(*)(id,SEL))objc_msgSend)(WKPreferences.class,lf))if([[f valueForKey:@"key"] isEqual:@"TextAutosizingUsesIdempotentMode"])((void(*)(id,SEL,BOOL,id))objc_msgSend)(c.preferences,se,NO,f);
    [self.w removeFromSuperview]; self.w=[[WKWebView alloc]initWithFrame:CGRectMake(0,0,L,H) configuration:c]; self.w.navigationDelegate=self; self.w.scrollView.contentInsetAdjustmentBehavior=UIScrollViewContentInsetAdjustmentNever;
    self.w.customUserAgent=@"Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";
    if(!self.window){ self.window=[[UIWindow alloc]initWithFrame:CGRectMake(0,0,MAX(L,800),MAX(H,844))]; self.window.rootViewController=[UIViewController new]; self.window.hidden=NO; }
    [self.window.rootViewController.view addSubview:self.w]; ((void(*)(id,SEL,double))objc_msgSend)(self.w,so,getenv("DENSITE")?atof(getenv("DENSITE")):3); tourne(0.3);
    id app=((id(*)(id,SEL))objc_msgSend)(NSClassFromString(@"NSApplication"),NSSelectorFromString(@"sharedApplication"));
    if(!getenv("VISIBLE"))for(id f in [app valueForKey:@"windows"]){ ((void(*)(id,SEL,double))objc_msgSend)(f,NSSelectorFromString(@"setAlphaValue:"),0.0); ((void(*)(id,SEL,BOOL))objc_msgSend)(f,NSSelectorFromString(@"setIgnoresMouseEvents:"),YES); }
    if(getenv("COOKIE"))for(NSString*l in [[NSString stringWithContentsOfFile:@(getenv("COOKIE")) encoding:4 error:nil] componentsSeparatedByString:@";"]){ NSString*t=[l stringByTrimmingCharactersInSet:NSCharacterSet.whitespaceAndNewlineCharacterSet]; NSRange e=[t rangeOfString:@"="]; if(e.location==NSNotFound)continue;
      NSHTTPCookie*k=[NSHTTPCookie cookieWithProperties:@{NSHTTPCookieName:[t substringToIndex:e.location],NSHTTPCookieValue:[t substringFromIndex:e.location+1],NSHTTPCookieDomain:[NSURL URLWithString:base].host,NSHTTPCookiePath:@"/",NSHTTPCookieSecure:@"TRUE"}]; __block BOOL f=NO; [c.websiteDataStore.httpCookieStore setCookie:k completionHandler:^{f=YES;}]; while(!f)tourne(0.02); }
    [self.w loadRequest:[NSURLRequest requestWithURL:[NSURL URLWithString:u]]]; NSDate*f=[NSDate dateWithTimeIntervalSinceNow:40]; while(!self.charge&&f.timeIntervalSinceNow>0)tourne(0.05);
    [self js:@"await document.fonts.ready; await new Promise(r=>setTimeout(r,1200)); return 1"];
    if(getenv("JSAV")){ printf("  jsav : %s\n",[[[self js:[NSString stringWithContentsOfFile:@(getenv("JSAV")) encoding:4 error:nil]] description] UTF8String]); tourne(0.5); }
    int p=((int(*)(id,SEL))objc_msgSend)(self.w,NSSelectorFromString(@"_webProcessIdentifier")); UIScrollView*s=self.w.scrollView; double depart=mo(p),maxi=depart,ou=0,y=0,t0=CFAbsoluteTimeGetCurrent(),der=0;
    NSArray*cs=getenv("CALQUES")?[@(getenv("CALQUES")) componentsSeparatedByString:@","]:@[]; NSUInteger ic=0;
    while(!self.morte){ double fin=MAX(0,s.contentSize.height-H); y=MIN(y+pas,fin); [s setContentOffset:CGPointMake(0,y) animated:NO]; tourne(0.016); double m=mo(p); if(m>maxi){maxi=m;ou=y;}
      if(ic<cs.count&&y>=[cs[ic] doubleValue]){ ic++; [self calques:y page:m]; } double t=CFAbsoluteTimeGetCurrent()-t0; if(getenv("DETAIL")&&t-der>=1){ der=t; printf("  %4.0f s  y %6.0f  %5.0f Mo\n",t,y,m); } if(y>=fin)break; }
    for(int k=0;k<60&&!self.morte;k++){ tourne(0.02); double m=mo(p); if(m>maxi){maxi=m;ou=y;} }
    printf("%-26s %5.0f Mo au plus haut (à y %.0f), %.0f à l'ouverture%s\n",g[i].UTF8String,maxi,ou,depart,self.morte?"  !!! LA PAGE S'EST ARRÊTÉE":""); fflush(stdout); }
  exit(0); }
@end
int main(int c,char**v){ @autoreleasepool{ if(c<5){puts("defile largeur hauteur px pages…");return 1;} return UIApplicationMain(c,v,nil,@"D"); } }
