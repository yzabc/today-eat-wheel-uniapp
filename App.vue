<script>
export default {
  onLaunch() {
    console.log('Today Eat Wheel launched')
  }
}
</script>

<style>
page {
  background: #f5f5f7;
  color: #111111;
  font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'PingFang SC', 'Helvetica Neue', sans-serif;
}

view, text, button {
  box-sizing: border-box;
}

button {
  margin: 0;
  padding: 0;
  line-height: 1;
  background: transparent;
}

button::after {
  border: none;
}
</style>
