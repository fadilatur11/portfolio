// Offline renderer for the portfolio's sky plates. Coordinates in shadow radii.
// g++ -O3 -fopenmp tools/orbit.cpp -o /tmp/orbit
// /tmp/orbit 0 2800 | convert ppm:- -quality 93 public/img/scene/orbit-0.webp
#include <cstdio>
#include <cmath>
#include <vector>
#include <algorithm>
#include <random>
using namespace std;

float sat(float x){ return clamp(x,0.f,1.f); }
float sq(float x){return x*x;}
float mix(float a,float b,float t){return a+(b-a)*t;}
float smooth(float t){return t*t*(3-2*t);}
float step(float a,float b,float t){return smooth(sat((t-a)/(b-a)));}
float rhash(unsigned x,unsigned y){
 unsigned u=x*14519u+y*7182767u;
 u=(u^(u>>16))*0x7feb352du; u=(u^(u>>15))*0x846ca68bu;
 return ((u^(u>>16))>>8)/16777216.f-.5f;
}
float noise(float x,float y) {
 int ix=floor(x),iy=floor(y);
 float a=smooth(x-ix),b=smooth(y-iy);
 return mix(mix(rhash(ix,iy),rhash(ix+1,iy),a),mix(rhash(ix,iy+1),rhash(ix+1,iy+1),a),b);
}
float fb(float x,float y,int n=7,float gain=.64f) {
 float t=0,w=1;
 while(n--) {
  t+=noise(x,y)*w;
  float tx=1.6f*x-1.26f*y;
  y=1.26f*x+1.6f*y;x=tx+43.1f;w*=gain;
 }
 return t;
}
float plasma(float x,float r){
 float d=fb(3*x,12*r,6);
 float t=r+.023f*d;
 return expf(1.4f*fb(x*4,t*36,7,.7f)+1.15f*fb(x*.8f,t*96,4)+.9f*noise(x*2,t*242)+d*.9f);
}
float sky(float x,float y){
 float f=fb(x*.86f+50,y*1.3f,8);
 float g=fb(x+f*.56f,y*2.8f+f*.8f,9,.73f);
 float k=fb(x*3+g*.6f,y*4+f,6,.74f);
 return (.05f+expf(g*2.8f+k*1.8f+f*1.6f))*.012f;
}
float hole(float x,float y,float r){
 float q=abs(y), a=x/(.32f+r);
 float shadow=step(.928f,.997f,r);
 float dust=sky(x,y)*(.45f+expf(-q*.95f))*shadow;
 float width=.052f+.031f*abs(x)+.021f*x*x;
 float v=y-.084f-.055f*sqrtf(.4f+x*x);
 float bias=expf(-.74f*a);
 // Light bent around the far side of the shadow. Compress the lower image.
 float b=sqrtf(x*x+sq(q*(y<0?.93f:1.13f)));
 float u=b-1.01f;
 float m=step(0,.37f,q);
 float fall=y<0?7.8f:15.f;
 float edge=expf(-max(0.f,u)*fall)*step(-.045f,.016f,u);
 float arc=m*edge*(.55f+plasma(a*1.36f,u)*.85f)*(y<0?1.95f:.51f);
 float halo=(.4f*expf(-abs(u)*4.5f)+.6f*expf(-abs(u)*26))*m*shadow;
 float photon=expf(-abs(r-.942f)*120)*(.5f+noise(a*80,r*7))+.065f*expf(-abs(r-.94f)*17);
 float glow=expf(-abs(y)*3.4f)*shadow*.32f;
 // Near-side torus: optically thick inner filaments, volatile outer dust.
 float z=v/width;
 float turbulence=fb(3*x,10*y,6);
 float front=expf(-abs(z)*1.36f)*(.62f+plasma(x*.36f,v*.82f+.006f*turbulence));
 front+=.17f*expf(-abs(z)*.42f+fb(x*1.9f,v*14,7,.73f)*2.1f);
 front+=1.2f*expf(-abs(z)*7);
 front*=3.78f*expf(-.62f*abs(x))*(1-.45f*a);
 return dust+front+bias*(glow+arc+halo+photon);
}

float planet(float x,float y,float r){
 float h=1.11f;
 float light=sky(x,y)*2;
 if (r<h){
  float z=sqrtf(sq(h)-r*r);
  float v=y-.12f*z+.022f*fb(x*3,y*8);
  float bands=expf(.48f*fb(x*1.5f,v*35,5)+.44f*noise(x*.9f,v*9));
  float lit=sat(-.76f*x-.51f*y-.49f*z);
  light=bands*(lit*.95f+.012f)+.66f*powf(1-z/h,4)*(.1f+lit);
 }
 float b=hypotf(x,y*4.7f);
 float rim=expf(-abs(r-h)*32)*sat(-.78f*x-.62f*y+.12f);
 light+=rim*2+.3f*expf(-abs(r-h)*3)*sat(-.8f*x-.42f*y);
 if (y>0||r>h){
  float rings=step(1.32f,1.5f,b)*step(2.7f,2.27f,b)*(.13f+.9f*step(1.64f,1.71f,b));
  rings*=1-step(2,2.025f,b)*step(2.13f,2.08f,b);
  rings+=.52f*expf(-abs(b-2.72f)*164)+.2f*expf(-abs(b-1.3f)*100);
  light+=rings*expf(fb(2,b*128,4)*1.35f)*(.09f+step(.85f,-1,x)*1.2f);
 }
 return light;
}
float nova(float x,float y,float r){
 float a=atan2f(y,x);
 float k=fb(x,y,8,.74f);
 float u=r+.35f*k;
 float v=fb(x*2+k,y*2-k,8,.74f);
 float jets=expf(1.56f*fb(sinf(a)*22,cosf(a)*22+u*.9f,5));
 float clouds=expf(k*2.6f-v*2.3f+fb(x*6+v,y*6,6)*1.6f);
 float wave=expf(-abs(u-1.15f)*4)*(.17f+clouds*.33f);
 float star=.067f/(.0002f+r*r)+expf(-abs(y)*114-abs(x)*2)*4+expf(-abs(x)*184-abs(y)*5)*2;
 return star+sky(x,y)*1.6f+wave+jets*expf(-r*3)*1.1f+clouds*.18f*expf(-r);
}
struct RGB {float r,g,b;};
int main(int argc,char**argv){
 const int scene=atoi(argv[1]), W=atoi(argv[2]),H=W*2/3;
 vector<float> data(W*H),tmp(W*H),blur(W*H),out(W*H);
 #pragma omp parallel for schedule(dynamic)
 for(int j=0;j<H;j++) for(int i=0;i<W;i++){
  float X=i*10.f/W-6.8f,Y=(j-H/2)*10.f/W;
  float x=.92718f*X-.37461f*Y,y=.37461f*X+.92718f*Y;
  float r=hypotf(x,y);
  data[j*W+i]=scene==0?hole(x,y,r):scene==1?planet(.94f*X+.3412f*Y,-.3412f*X+.94f*Y,r):nova(x,y,r);
 }
 mt19937 gen(2026);
 for(int k=0;k<W*9;k++){
  int i=gen()%W,j=gen()%H;
  float r=hypotf(i*10.f/W-6.8f,(j-H/2)*10.f/W);
  if(r<1) continue;
  float l=powf(gen()/4294967296.f,6);
  float s=.38f+.25f*l+(k%71==0?1:0);
  for(int a=-5;a<=5;a++)for(int b=-5;b<=5;b++){
   if(i+a>=0&&i+a<W&&j+b>=0&&j+b<H)
    data[(j+b)*W+i+a]+=1.5f*l*expf(-(a*a+b*b)/(s*s))*(s>1?3:1);
  }
 }
 out=blur=data;
 for(float scale:{.01f,.05f,.2f,.6f}){
  int rad=max(1,int(scale*W/10));
  for(int p=0;p<2;p++){
   #pragma omp parallel for
   for(int j=0;j<H;j++){
    double sum=rad*blur[j*W];
    for(int i=-rad;i<W;i++){
     sum+=blur[j*W+min(i+rad,W-1)];
     if(i>=0){tmp[j*W+i]=sum/(2*rad+1);sum-=blur[j*W+max(i-rad,0)];}
    }
   }
   #pragma omp parallel for
   for(int i=0;i<W;i++){
    double sum=rad*tmp[i];
    for(int j=-rad;j<H;j++){
     sum+=tmp[min(j+rad,H-1)*W+i];
     if(j>=0){blur[j*W+i]=sum/(2*rad+1);sum-=tmp[max(j-rad,0)*W+i];}
    }
   }
  }
  for(int k=0;k<W*H;k++)out[k]+=blur[k]*(scale<.1f?.21f:.13f);
 }
 printf("P6\n%d %d\n255\n",W,H);
 for(int k=0;k<W*H;k++){
  float l=max(0.f,out[k]);
  float grain=rhash(k%W,k/W)*(.013f+.069f*sat(l*2));
  RGB c={1-expf(-l*1.42f),1-expf(-l*.445f),1-expf(-l*.17f)};
  if(scene==1)c={1-expf(-l*.53f),1-expf(-l*1.1f),1-expf(-l*2.4f)};
  if(scene==2)c={1-expf(-l*1.08f),1-expf(-l*.41f),1-expf(-l*1.67f)};
  for(float v:{c.r,c.g,c.b})putchar(255*sat(powf(v,1.06f)+.018f+grain));
 }
}
