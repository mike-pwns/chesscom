# chesscom
really just a 30min quick thing after i watched some gothamchess at 2am :)


### statement so i probably dont get sued or whatever
wsp guys yall know i didnt program all of chess.com (well, maybe i did for all you know) - but like this is just an electron wrapper - its has nothin' to do with the chess.com domain whatsoever.. say it with me: 

**THIS REPO IS NOT AFFILIATED WITH, ENDORSED BY, OR MAINTAINED BY CHESS.COM IN ANY WAY. CHESS.COM, ITS WEBSITE, TRADEMARKS AND SERVICES BELONG TO THEIR RESPECTIVE OWNERS.**

.. whew! thats the most formal im ever getting on this github!! 

### problem
heres the thing, i got linux - and theres no native chess.com app.. having used electron like once or twice, decided imma just make this into an electron app. 

why?

just cuz i need to get good at this game, and i dont really feel like logging into my account each time (my browsers on my computer all have "delete data on exit", so no persistence pretty much). so this applet kinda fixes that. 

GM here we go..... slowly XD

### features

- standalone electron window
- persistent login sessions
- built-in ad and tracking blocker

### setup (for nerds)

**option 1: AppImage**

1. download the AppImage from releases.
2. make it executable w/ `chmod +x chesscom.AppImage`
3. and... run it! (do that with `./chesscom.AppImage`)
4. log into your account through the window and you'll be fine. persistence is in user data dir (in user config dir on linux).

**option 2: build urself**

1. clone this repo
   
`git clone https://github.com/mike-pwns/chesscom.git`

2. go into the repo, install npm stuff (maybe you need to install npm idk - thats ur problem)

```
cd chesscom/
npm install
```

3. build that thang!! (or directly run it with `npm start`)

`npm run dist`

4. go into the build and run the appimage yknow?

```
cd dist/
*run whatever the thing is called; something something 1.0.0.AppImage
```

### resources / credits
- chess.com (duh)
- electron
- adblocker (@cliqz/adblocker-electron)
- gothamchess (indirectly but important)
