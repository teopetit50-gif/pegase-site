// defile.m : fait descendre une page comme au doigt, dans le WebKit d'iPhone livré avec macOS (voir banc.m), et relève la mémoire qu'elle prend.
// Pourquoi : un iPhone recharge tout seul une page trop lourde (« à chaque fois qu'on descend ça réinitialise la page », Teo, 24/12/2026). Un Mac ne le fait
// pas : il faut lire le chiffre. Repère du 24/12 : 257 Mo pour scale.com, 1 150 pour notre accueil fautif, 360 après correction.
// Usage direct : defile <largeur> <hauteur> <px par image> pages… ; en pratique, passer par memoire.sh.
// env : BASE, COOKIE (fichier « nom=valeur »), DENSITE (3 ; 2 pour un iPad), IDEM=1 (iPad), JSAV et JSAP (fichiers JS lancés après le chargement, puis à la fin ; leur réponse s'affiche),
//       STYLE (du CSS posé avant tout le reste, pour essayer une correction sans rien mettre en ligne), JSD (fichier JS lancé avant ceux de la page), PID=1 (les numéros de la page et du moteur graphique, pour `sample`),
//       CALQUES (positions où lister ce que la page garde à part, séparées par des virgules), N (combien en lister), DETAIL=1 (une ligne par seconde ou par arrêt),
//       ARRET (secondes passées sur chaque écran, comme un visiteur : 2.5), TOURS (descentes et remontées), FLUIDE=1 (temps de calcul par image), DEPUIS et JUSQUA (positions de départ et d'arrivée, pour ne mesurer qu'un morceau)
#import <UIKit/UIKit.h>
#import <WebKit/WebKit.h>
#import <objc/message.h>
#include <sys/resource.h>
#include <mach/mach_time.h>
extern int proc_pid_rusage(int pid, int flavor, rusage_info_t *buffer);
static double mo(int pid){ struct rusage_info_v4 r; memset(&r,0,sizeof r); return pid>0&&!proc_pid_rusage(pid,RUSAGE_INFO_V4,(rusage_info_t*)&r)?r.ri_phys_footprint/1048576.0:-1; }
/* temps de calcul pris par un procédé, en millisecondes : la surcharge du Mac ne le fausse pas, au contraire des images par seconde */
static double calcul(int pid){ static mach_timebase_info_data_t b; if(!b.denom)mach_timebase_info(&b); struct rusage_info_v4 r; memset(&r,0,sizeof r); return pid>0&&!proc_pid_rusage(pid,RUSAGE_INFO_V4,(rusage_info_t*)&r)?(double)(r.ri_user_time+r.ri_system_time)*b.numer/b.denom/1e6:0; }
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
    if(getenv("JSD"))[c.userContentController addUserScript:[[WKUserScript alloc]initWithSource:[NSString stringWithContentsOfFile:@(getenv("JSD")) encoding:4 error:nil] injectionTime:WKUserScriptInjectionTimeAtDocumentStart forMainFrameOnly:YES]];
    if(getenv("STYLE")){ NSString*j=[NSString stringWithFormat:@"const s=document.createElement('style');s.textContent=%@;document.documentElement.append(s)",[[NSString alloc]initWithData:[NSJSONSerialization dataWithJSONObject:@(getenv("STYLE")) options:NSJSONWritingFragmentsAllowed error:nil] encoding:4]];
      [c.userContentController addUserScript:[[WKUserScript alloc]initWithSource:j injectionTime:WKUserScriptInjectionTimeAtDocumentStart forMainFrameOnly:YES]]; }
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
    BOOL fluide=getenv("FLUIDE")!=NULL; double tc=0,tg=0,ti=0,pire=0,oup=0; if(fluide)[self js:@"window.__n=0;(function t(){window.__n++;requestAnimationFrame(t)})();return 1"];
    NSArray*cs=getenv("CALQUES")?[@(getenv("CALQUES")) componentsSeparatedByString:@","]:@[]; NSUInteger ic=0;
    /* le moteur graphique (images, vidéo, WebGL) vit dans un autre procédé : l'iPhone compte les deux */
    SEL gs=NSSelectorFromString(@"_gpuProcessIdentifier"); int gp=((int(*)(id,SEL))objc_msgSend)(self.w,gs); double maxg=0,maxs=0,ous=0; __block int relances=0; if(getenv("PID")){ printf("pid %d %d\n",p,gp); fflush(stdout); }
    double arret=getenv("ARRET")?atof(getenv("ARRET")):0; int tours=getenv("TOURS")?atoi(getenv("TOURS")):1; double depuis=getenv("DEPUIS")?atof(getenv("DEPUIS")):0; if(depuis>0){ y=depuis; [s setContentOffset:CGPointMake(0,y) animated:NO]; tourne(2.5); depart=maxi=mo(p); } double jusqua=getenv("JUSQUA")?atof(getenv("JUSQUA")):1e9;
    #define RELEVE { double m=mo(p),h=0; int n=((int(*)(id,SEL))objc_msgSend)(self.w,gs); if(n>0){ if(gp>0&&n!=gp)relances++; gp=n; h=MAX(0,mo(gp)); } if(m>maxi){maxi=m;ou=y;} if(h>maxg)maxg=h; if(m+h>maxs){maxs=m+h;ous=y;} if(m>em)em=m; if(h>eg)eg=h; }
    for(int tour=0;tour<tours&&!self.morte;tour++){ BOOL bas=tour%2==0;
      while(!self.morte){ double c0=calcul(p),g0=calcul(gp),n0=fluide?[[self js:@"return window.__n"] doubleValue]:0,em=0,eg=0,fin=MIN(MAX(0,s.contentSize.height-H),jusqua),but=arret>0?(bas?MIN(y+H*0.8,fin):MAX(y-H*0.8,0)):(bas?fin:0);
        while(!self.morte&&y!=but){ y=bas?MIN(y+pas,but):MAX(y-pas,but); [s setContentOffset:CGPointMake(0,y) animated:NO]; tourne(0.016); RELEVE
          if(ic<cs.count&&y>=[cs[ic] doubleValue]){ ic++; [self calques:y page:mo(p)]; }
          double t=CFAbsoluteTimeGetCurrent()-t0; if(getenv("DETAIL")&&!arret&&t-der>=1){ der=t; printf("  %4.0f s  y %6.0f  %5.0f Mo\n",t,y,mo(p)); } }
        /* un visiteur s'arrête : les animations jouent, et c'est là que la mémoire monte */
        for(double fin2=CFAbsoluteTimeGetCurrent()+arret;!self.morte&&CFAbsoluteTimeGetCurrent()<fin2;){ tourne(0.05); RELEVE }
        double ci=0,gi=0,ni=0; if(fluide&&!self.morte){ ci=calcul(p)-c0; gi=calcul(gp)-g0; ni=[[self js:@"return window.__n"] doubleValue]-n0; tc+=ci; tg+=gi; ti+=ni; if(ni>5&&ci/ni>pire){pire=ci/ni;oup=y;} }
        if(getenv("DETAIL")&&arret>0){ printf("  %4.0f s  y %6.0f  page %5.0f (repos %5.0f)  graphique %5.0f (repos %5.0f)",CFAbsoluteTimeGetCurrent()-t0,y,em,mo(p),eg,MAX(0,mo(gp))); if(fluide)printf("  calcul par image %5.1f ms + %4.1f graphique, %3.0f images",ni?ci/ni:0,ni?gi/ni:0,ni); printf("\n"); fflush(stdout); }
        if(y==(bas?fin:0))break; } }
    if(fluide&&ti>0)printf("  calcul par image : %.1f ms en moyenne (+ %.1f pour le moteur graphique), %.1f au pire à y %.0f ; au-delà de 16, ça saccade\n",tc/ti,tg/ti,pire,oup);
    { double em=0,eg=0; for(int k=0;k<60&&!self.morte;k++){ tourne(0.02); RELEVE } }
    if(getenv("JSAP")&&!self.morte)printf("%s\n",[[[self js:[NSString stringWithContentsOfFile:@(getenv("JSAP")) encoding:4 error:nil]] description] UTF8String]);
    if(getenv("JSAP")&&!self.morte){ tourne(0.4); printf("  la page peut défiler : %s\n",self.w.scrollView.scrollEnabled?"oui":"non"); }
    printf("%-26s %5.0f Mo au plus haut (à y %.0f), %.0f à l'ouverture ; avec le moteur graphique %.0f (à y %.0f), graphique seul %.0f%s%s\n",g[i].UTF8String,maxi,ou,depart,maxs,ous,maxg,relances?"  !!! MOTEUR GRAPHIQUE RELANCÉ":"",self.morte?"  !!! LA PAGE S'EST ARRÊTÉE":""); fflush(stdout); }
  exit(0); }
@end
int main(int c,char**v){ @autoreleasepool{ if(c<5){puts("defile largeur hauteur px pages…");return 1;} return UIApplicationMain(c,v,nil,@"D"); } }
