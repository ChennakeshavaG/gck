import Foundation
import PDFKit
import AppKit
// Render every page of a PDF to a PNG of a given pixel width.
// Usage: swift render.swift in.pdf outdir width
let a = CommandLine.arguments
let doc = PDFDocument(url: URL(fileURLWithPath: a[1]))!
let width = CGFloat(Double(a[3])!)
print("pages", doc.pageCount)
for i in 0..<doc.pageCount {
  let page = doc.page(at: i)!
  let b = page.bounds(for: .cropBox)
  let rot = page.rotation % 180 != 0
  let pw = rot ? b.height : b.width, ph = rot ? b.width : b.height
  let scale = width / pw
  let w = Int(width), h = Int(ph * scale)
  let ctx = CGContext(data: nil, width: w, height: h, bitsPerComponent: 8, bytesPerRow: 0, space: CGColorSpaceCreateDeviceRGB(), bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
  ctx.setFillColor(CGColor(red: 1, green: 1, blue: 1, alpha: 1))
  ctx.fill(CGRect(x: 0, y: 0, width: w, height: h))
  ctx.scaleBy(x: scale, y: scale)
  page.draw(with: .cropBox, to: ctx)
  let rep = NSBitmapImageRep(cgImage: ctx.makeImage()!)
  let data = rep.representation(using: .png, properties: [:])!
  try! data.write(to: URL(fileURLWithPath: String(format: "%@/slide-%02d.png", a[2], i + 1)))
}
// Also dump the embedded text, page by page.
for i in 0..<doc.pageCount { print("=== PAGE \(i+1) ==="); print(doc.page(at: i)!.string ?? "") }
