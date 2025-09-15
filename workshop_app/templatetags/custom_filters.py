from django import template

register = template.Library()

@register.filter(name='has_group')
def has_group(user, group_name):
    return user.groups.filter(name=group_name).exists()

@register.filter(name='add_class')
def add_class(field, css_class):
    """Add CSS class to form field"""
    return field.as_widget(attrs={'class': css_class})

@register.filter(name='add_placeholder')
def add_placeholder(field, placeholder):
    """Add placeholder to form field"""
    return field.as_widget(attrs={'placeholder': placeholder})

@register.filter(name='add_attrs')
def add_attrs(field, attrs):
    """Add multiple attributes to form field
    Usage: {{ field|add_attrs:'class:form-control,placeholder:Enter text' }}
    """
    attrs_dict = {}
    for attr in attrs.split(','):
        key, value = attr.split(':')
        attrs_dict[key.strip()] = value.strip()
    return field.as_widget(attrs=attrs_dict)
