package feature_test

import (
	"testing"

	"app/tests"
)

func TestTheHelloWorldEndpointReturnsJSON(t *testing.T) {
	client := tests.New(t)

	client.GetJSON("/").AssertOK().AssertJSON(map[string]string{"message": "Hello, World!"})
}
