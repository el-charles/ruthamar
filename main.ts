input.onButtonPressed(Button.A, function () {
    basic.showString("barato")
    basic.showIcon(IconNames.TShirt)
    basic.showNumber(250)
    music.play(music.stringPlayable("- C5 E D E D C - ", 120), music.PlaybackMode.UntilDone)
})
input.onButtonPressed(Button.B, function () {
    basic.showString("buena venta")
    basic.showIcon(IconNames.Cow)
    basic.showNumber(250)
    music.play(music.stringPlayable("- E G - C5 G E D ", 120), music.PlaybackMode.UntilDone)
})
basic.showString("compra")
