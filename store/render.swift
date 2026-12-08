// Render a URL to an exact-size PNG without alpha (store screenshots).
// swift render.swift <url> <out.png> <width> <height> <light|dark>
import AppKit
import WebKit
import ImageIO

let a = CommandLine.arguments
let (url, out, w, h, dark) = (URL(string: a[1])!, a[2], Int(a[3])!, Int(a[4])!, a[5] == "dark")

final class Loader: NSObject, WKNavigationDelegate {
  func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
    DispatchQueue.main.asyncAfter(deadline: .now() + 2.0) {
      let config = WKSnapshotConfiguration()
      config.rect = CGRect(x: 0, y: 0, width: w, height: h)
      webView.takeSnapshot(with: config) { image, error in
        guard let image, let cg = image.cgImage(forProposedRect: nil, context: nil, hints: nil) else {
          print("snapshot failed: \(String(describing: error))"); exit(1)
        }
        // RGB without alpha: stores want 24-bit PNGs.
        let ctx = CGContext(data: nil, width: w, height: h, bitsPerComponent: 8, bytesPerRow: 0,
          space: CGColorSpace(name: CGColorSpace.sRGB)!, bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue)!
        ctx.interpolationQuality = .high
        ctx.draw(cg, in: CGRect(x: 0, y: 0, width: w, height: h))
        let dest = CGImageDestinationCreateWithURL(URL(fileURLWithPath: out) as CFURL, "public.png" as CFString, 1, nil)!
        CGImageDestinationAddImage(dest, ctx.makeImage()!, nil)
        guard CGImageDestinationFinalize(dest) else { print("write failed"); exit(1) }
        print(out); exit(0)
      }
    }
  }
}

let app = NSApplication.shared
app.setActivationPolicy(.prohibited)
let web = WKWebView(frame: CGRect(x: 0, y: 0, width: w, height: h))
web.appearance = NSAppearance(named: dark ? .darkAqua : .aqua)
let window = NSWindow(contentRect: web.frame, styleMask: .borderless, backing: .buffered, defer: false)
window.contentView = web
let loader = Loader()
web.navigationDelegate = loader
web.load(URLRequest(url: url))
DispatchQueue.main.asyncAfter(deadline: .now() + 20) { print("timeout"); exit(2) }
app.run()
