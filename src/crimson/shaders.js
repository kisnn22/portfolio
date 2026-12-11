export const vertex = `
attribute vec3 scattered;
attribute vec3 tint;
uniform float uProgress,uTime,uDpr;
uniform vec2 uPointer;
varying vec3 vTint;
void main(){
 float p=smoothstep(0.,1.,uProgress);
 vec3 pos=mix(scattered,position,p);
 pos.z+=sin(pos.x*9.+uTime)*.025*p;
 vec2 delta=pos.xy-uPointer;
 pos.xy+=delta*exp(-dot(delta,delta)*12.)*.15*p;
 vec4 mv=modelViewMatrix*vec4(pos,1.);
 gl_Position=projectionMatrix*mv;
 gl_PointSize=clamp(10.*uDpr/max(1.,-mv.z),1.,5.*uDpr);
 vTint=tint;
}`;
export const fragment=`
varying vec3 vTint;
void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vTint,1.-smoothstep(.12,.5,d));}
`;