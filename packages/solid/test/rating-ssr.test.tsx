import { renderToString } from "@solidjs/web"
import { expect, test } from "vitest"
import { Rating, RatingItem } from "../src/rating"

test("the server makes an item's icon once for each star", () => {
  let icons = 0
  const Icon = () => {
    icons++
    return <svg aria-hidden="true" />
  }
  renderToString(() => (
    <Rating aria-label="Rating">
      <RatingItem>
        <Icon />
      </RatingItem>
    </Rating>
  ))
  expect(icons).toBe(5)
})
