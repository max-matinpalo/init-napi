#include <node_api.h>
#include <stdio.h>


void helloC() {
	printf("Hello from the C world!\n");
}

// Every c function need a wapper
napi_value wrap_helloC(napi_env env, napi_callback_info info) {
	helloC();
	return NULL;
}

// Init - Register wrappers
napi_value Init(napi_env env, napi_value exports) {

	napi_property_descriptor desc = {
		.utf8name = "helloC",
		.method = wrap_helloC,
		.attributes = napi_default
	};
	napi_define_properties(env, exports, 1, &desc);	
	
	return exports;
}


// macro for platform-specific "boilerplate"
NAPI_MODULE(NODE_GYP_MODULE_NAME, Init)