import zlib,struct,os,json
B='/data/data/com.termux/files/home/nour'
def mk(S):
 a=bytearray(); c=S/2
 for y in range(S):
  a.append(0)
  for x in range(S):
   dx=x-c; dy=y-c; d=(dx*dx+dy*dy)**.5; col=(11,18,16)
   if d<=.43*S: col=(52,211,153) if d>=.38*S else (18,36,30)
   d1=((x-c)**2+(y-c+.05*S)**2)**.5
   d2=((x-c-.06*S)**2+(y-c+.10*S)**2)**.5
   if d1<=.17*S and d2>.14*S: col=(251,191,36)
   if abs(x-c-.09*S)+abs(y-c+.11*S)<=.032*S: col=(251,191,36)
   a.extend(col)
 def ch(t,d): return struct.pack('>I',len(d))+t+d+struct.pack('>I',zlib.crc32(t+d)&0xffffffff)
 return b'\x89PNG\r\n\x1a\n'+ch(b'IHDR',struct.pack('>IIBBBBB',S,S,8,2,0,0,0))+ch(b'IDAT',zlib.compress(bytes(a),9))+ch(b'IEND',b'')
for S,n in [(192,'icon-192.png'),(512,'icon-512.png'),(180,'icon-180.png')]:
 open(B+'/'+n,'wb').write(mk(S))
m={'name':'\u0646\u0648\u0631 \u2014 \u0627\u0644\u0642\u0631\u0622\u0646 \u0648\u0627\u0644\u0635\u0644\u0627\u0629','short_name':'\u0646\u0648\u0631','start_url':'./nour.html','scope':'./','display':'standalone','background_color':'#0b1210','theme_color':'#0b1210','lang':'ar','dir':'rtl','icons':[{'src':'icon-192.png','sizes':'192x192','type':'image/png'},{'src':'icon-512.png','sizes':'512x512','type':'image/png'}]}
json.dump(m,open(B+'/manifest.json','w'))
h=open(B+'/nour.html',encoding='utf-8').read()
if 'icon-192.png' not in h:
 h=h.replace('<link rel="manifest" href="manifest.json">','<link rel="manifest" href="manifest.json">\n<link rel="icon" href="icon-192.png">\n<link rel="apple-touch-icon" href="icon-180.png">',1)
 open(B+'/nour.html','w',encoding='utf-8').write(h)
print('ICON_OK')
