"""Search Details for the pictures: Moonlight Sonata, made up of public facts, no internet."""
import os, sys; sys.path.insert(0,os.environ['AMETONE_APP']+'/backend/tests'); import details_sources as D
D.LENGTH['s']=322
def rec(title,artist,album,extra=0):
    r=D._id(title+album); g={'id':D._id('g'+album),'primary-type':'Album'}
    D._songs[r]={'id':r,'title':'I. Adagio sostenuto (Moonlight Sonata, Op. 27 No. 2)','score':100,'length':322000,'first-release-date':'1801-03-03','artist-credit':[{'name':'Ludwig van Beethoven','artist':{'name':'Ludwig van Beethoven','genres':[]}}],'genres':[{'name':'classical','count':9},{'name':'sonata','count':6}],
    'releases':[{'id':D._id('r'+album),'title':album,'status':'Official','date':'1801','release-group':g}],
    'relations':[{'type':'performance','work':{'id':D._id('w'+title),'attributes':[{'type':'Key','value':'C-sharp minor'}],'relations':[{'type':'composer','artist':{'name':'Ludwig van Beethoven'}}]}}]}
    return D._songs[r]
D._recording=rec
_s=D._search; D._search=lambda q:[rec('m','','Moonlight Sonata'),rec('m','','Piano Sonatas')]
D._picture=lambda:open(os.environ['SAMPLE']+'/moon.jpg','rb').read()
_send=D.Handler._send
def send(self,status,body,kind='application/json'):
    import json
    if not isinstance(body,bytes): body=json.loads(json.dumps(body).replace('Found Label','Breitkopf & Härtel').replace('Breitkopf \\u0026','Breitkopf &').replace('Ada Composer','Ludwig van Beethoven'))
    _send(self,status,body,kind)
D.Handler._send=send
from http.server import ThreadingHTTPServer
ThreadingHTTPServer(('127.0.0.1',int(sys.argv[1])),D.Handler).serve_forever()
